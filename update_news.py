#!/usr/bin/env python3
"""
Standalone News Update Script for Cron Jobs

This script:
1. Fetches fresh news from all RSS sources
2. Updates the macro_db.json database
3. Updates the news arrays in both HTML files (if needed)
4. Auto-redeploys to Vercel

Usage:
    python3 update_news.py              # Full update + deploy
    python3 update_news.py --no-deploy  # Update only, skip Vercel
    python3 update_news.py --dry-run    # Show what would be done
    python3 update_news.py --verbose    # Extra debug output

Cron example (every 4 hours):
    0 */4 * * * cd /Users/builder/clawd/projects/geopolitical-tracker && /usr/bin/python3 update_news.py >> /tmp/news_update.log 2>&1
"""

import sys
import os
import json
import subprocess
import argparse
from datetime import datetime, timezone
from pathlib import Path

# Ensure we can import from the same directory
SCRIPT_DIR = Path(__file__).parent.resolve()
sys.path.insert(0, str(SCRIPT_DIR))

from news_fetcher import update_database, load_database, get_news_summary

# Configuration
VERCEL_PROJECT_PATH = SCRIPT_DIR
LOG_FILE = SCRIPT_DIR / "logs" / "update_history.json"


def log_message(msg: str, level: str = "INFO"):
    """Print timestamped log message."""
    timestamp = datetime.now(timezone.utc).strftime("%Y-%m-%d %H:%M:%S UTC")
    print(f"[{timestamp}] [{level}] {msg}")


def save_update_log(result: dict):
    """Save update result to log file."""
    LOG_FILE.parent.mkdir(parents=True, exist_ok=True)
    
    # Load existing logs
    logs = []
    if LOG_FILE.exists():
        try:
            with open(LOG_FILE, 'r') as f:
                logs = json.load(f)
        except:
            logs = []
    
    # Add new log entry
    logs.append({
        "timestamp": datetime.now(timezone.utc).isoformat() + "Z",
        **result
    })
    
    # Keep only last 100 entries
    logs = logs[-100:]
    
    with open(LOG_FILE, 'w') as f:
        json.dump(logs, f, indent=2)


def deploy_to_vercel(dry_run: bool = False, verbose: bool = False) -> bool:
    """Deploy to Vercel production."""
    log_message("Deploying to Vercel...")
    
    if dry_run:
        log_message("DRY RUN: Would run 'vercel --prod --yes'", "DEBUG")
        return True
    
    try:
        # Change to project directory and deploy
        cmd = ["vercel", "--prod", "--yes"]
        
        if verbose:
            log_message(f"Running: {' '.join(cmd)}", "DEBUG")
        
        result = subprocess.run(
            cmd,
            cwd=str(VERCEL_PROJECT_PATH),
            capture_output=True,
            text=True,
            timeout=300  # 5 minute timeout
        )
        
        if result.returncode == 0:
            # Extract deployment URL from output
            output_lines = result.stdout.strip().split('\n')
            deployment_url = None
            for line in output_lines:
                if 'vercel.app' in line or 'https://' in line:
                    deployment_url = line.strip()
                    break
            
            log_message(f"✅ Deployment successful!")
            if deployment_url:
                log_message(f"   URL: {deployment_url}")
            return True
        else:
            log_message(f"❌ Deployment failed!", "ERROR")
            log_message(f"   stdout: {result.stdout}", "ERROR")
            log_message(f"   stderr: {result.stderr}", "ERROR")
            return False
            
    except subprocess.TimeoutExpired:
        log_message("❌ Deployment timed out after 5 minutes", "ERROR")
        return False
    except FileNotFoundError:
        log_message("❌ Vercel CLI not found. Install with: npm i -g vercel", "ERROR")
        return False
    except Exception as e:
        log_message(f"❌ Deployment error: {e}", "ERROR")
        return False


def run_update(
    deploy: bool = True, 
    dry_run: bool = False, 
    verbose: bool = False
) -> dict:
    """
    Run the full update process.
    
    Returns dict with results.
    """
    result = {
        "success": False,
        "news_fetched": 0,
        "news_total": 0,
        "deployed": False,
        "errors": []
    }
    
    log_message("=" * 60)
    log_message("🚀 Starting News Update Process")
    log_message("=" * 60)
    
    # Step 1: Get current state
    try:
        old_db = load_database()
        old_count = len(old_db.get('news', []))
        log_message(f"📊 Current news count: {old_count}")
    except Exception as e:
        log_message(f"⚠️  Could not load existing database: {e}", "WARN")
        old_count = 0
    
    # Step 2: Fetch and update news
    log_message("")
    log_message("🔄 Fetching news from all sources...")
    
    if dry_run:
        log_message("DRY RUN: Would fetch news from RSS feeds", "DEBUG")
        result["news_fetched"] = 0
        result["news_total"] = old_count
    else:
        try:
            new_db = update_database(verbose=verbose)
            new_count = len(new_db.get('news', []))
            fetched = new_count - old_count if new_count > old_count else 0
            
            result["news_fetched"] = fetched
            result["news_total"] = new_count
            
            log_message(f"✅ News update complete!")
            log_message(f"   New items: {fetched}")
            log_message(f"   Total items: {new_count}")
            
            # Get summary
            if verbose:
                summary = get_news_summary()
                log_message(f"   By type: {summary.get('byType', {})}")
                log_message(f"   By impact: {summary.get('byImpact', {})}")
                
        except Exception as e:
            log_message(f"❌ News fetch failed: {e}", "ERROR")
            result["errors"].append(f"News fetch: {str(e)}")
            return result
    
    # Step 3: Deploy to Vercel (if enabled and news was updated)
    if deploy:
        log_message("")
        if result["news_fetched"] > 0 or dry_run:
            deployed = deploy_to_vercel(dry_run=dry_run, verbose=verbose)
            result["deployed"] = deployed
            if not deployed and not dry_run:
                result["errors"].append("Vercel deployment failed")
        else:
            log_message("ℹ️  No new news items, skipping deployment")
            result["deployed"] = False
    else:
        log_message("ℹ️  Deployment disabled (--no-deploy)")
        result["deployed"] = False
    
    # Mark success
    result["success"] = len(result["errors"]) == 0
    
    # Final summary
    log_message("")
    log_message("=" * 60)
    if result["success"]:
        log_message("✅ Update completed successfully!")
    else:
        log_message("⚠️  Update completed with errors:", "WARN")
        for err in result["errors"]:
            log_message(f"   - {err}", "WARN")
    log_message("=" * 60)
    
    # Save log
    if not dry_run:
        save_update_log(result)
    
    return result


def main():
    parser = argparse.ArgumentParser(
        description="Update news database and deploy to Vercel",
        formatter_class=argparse.RawDescriptionHelpFormatter,
        epilog="""
Examples:
  %(prog)s                   # Full update + deploy
  %(prog)s --no-deploy       # Update only
  %(prog)s --dry-run         # Preview what would happen
  %(prog)s --verbose         # Show detailed output

Cron setup (every 4 hours):
  0 */4 * * * cd /path/to/project && python3 update_news.py >> /tmp/news.log 2>&1
        """
    )
    
    parser.add_argument(
        "--no-deploy", "-n",
        action="store_true",
        help="Skip Vercel deployment"
    )
    
    parser.add_argument(
        "--dry-run", "-d",
        action="store_true", 
        help="Show what would be done without making changes"
    )
    
    parser.add_argument(
        "--verbose", "-v",
        action="store_true",
        help="Show detailed output"
    )
    
    parser.add_argument(
        "--json",
        action="store_true",
        help="Output result as JSON"
    )
    
    args = parser.parse_args()
    
    # Run update
    result = run_update(
        deploy=not args.no_deploy,
        dry_run=args.dry_run,
        verbose=args.verbose
    )
    
    # Output
    if args.json:
        print(json.dumps(result, indent=2))
    
    # Exit code
    sys.exit(0 if result["success"] else 1)


if __name__ == "__main__":
    main()
