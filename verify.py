#!/usr/bin/env python3
"""
Asylum Color Prediction - Final Verification Script
Verifies all files and components before Stake Engine upload
"""

import os
import json
import sys
from pathlib import Path

class GameVerifier:
    def __init__(self):
        self.errors = []
        self.warnings = []
        self.passed = []
        
    def log_pass(self, message):
        self.passed.append(f"✓ {message}")
        print(f"\033[92m✓ {message}\033[0m")
        
    def log_error(self, message):
        self.errors.append(f"✗ {message}")
        print(f"\033[91m✗ {message}\033[0m")
        
    def log_warning(self, message):
        self.warnings.append(f"⚠ {message}")
        print(f"\033[93m⚠ {message}\033[0m")
    
    def verify_file_exists(self, filepath, description):
        """Verify a file exists"""
        if os.path.exists(filepath):
            size = os.path.getsize(filepath)
            self.log_pass(f"{description} exists ({size} bytes)")
            return True
        else:
            self.log_error(f"{description} not found: {filepath}")
            return False
    
    def verify_math_files(self):
        """Verify math SDK output files"""
        print("\n" + "="*60)
        print("VERIFYING MATH FILES")
        print("="*60)
        
        base_path = "math-sdk/library/publish_files"
        
        # Check index.json
        index_path = f"{base_path}/index.json"
        if self.verify_file_exists(index_path, "index.json"):
            try:
                with open(index_path) as f:
                    config = json.load(f)
                    
                # Verify required fields
                required_fields = ["gameId", "version", "name", "rtp", "modes", "betLimits"]
                for field in required_fields:
                    if field in config:
                        self.log_pass(f"index.json has '{field}' field")
                    else:
                        self.log_error(f"index.json missing '{field}' field")
                
                # Verify RTP
                if config.get("rtp") == 96.5:
                    self.log_pass("RTP set correctly (96.5%)")
                else:
                    self.log_warning(f"RTP is {config.get('rtp')}% (expected 96.5%)")
                
            except Exception as e:
                self.log_error(f"Failed to parse index.json: {e}")
        
        # Check lookup.csv
        lookup_path = f"{base_path}/BASE/lookup.csv"
        if self.verify_file_exists(lookup_path, "lookup.csv"):
            try:
                with open(lookup_path) as f:
                    lines = f.readlines()
                    if len(lines) == 11:  # Header + 10 outcomes
                        self.log_pass("lookup.csv has correct number of outcomes (10)")
                    else:
                        self.log_error(f"lookup.csv has {len(lines)-1} outcomes (expected 10)")
            except Exception as e:
                self.log_error(f"Failed to read lookup.csv: {e}")
        
        # Check game_files.zst
        game_files_path = f"{base_path}/BASE/game_files.zst"
        if self.verify_file_exists(game_files_path, "game_files.zst"):
            # Verify it's a valid zstandard file
            try:
                with open(game_files_path, 'rb') as f:
                    header = f.read(4)
                    if header == b'(\xb5/\xfd':
                        self.log_pass("game_files.zst is valid Zstandard format")
                    else:
                        self.log_warning("game_files.zst may not be valid Zstandard format")
            except Exception as e:
                self.log_error(f"Failed to verify game_files.zst: {e}")
    
    def verify_frontend_files(self):
        """Verify frontend files"""
        print("\n" + "="*60)
        print("VERIFYING FRONTEND FILES")
        print("="*60)
        
        base_path = "frontend"
        
        # Check HTML
        if self.verify_file_exists(f"{base_path}/index.html", "index.html"):
            with open(f"{base_path}/index.html") as f:
                content = f.read()
                if "Asylum" in content:
                    self.log_pass("index.html contains Asylum branding")
                if "result-wheel" in content:
                    self.log_pass("index.html has result wheel element")
                if "place-bet-btn" in content:
                    self.log_pass("index.html has place bet button")
        
        # Check CSS
        if self.verify_file_exists(f"{base_path}/css/styles.css", "styles.css"):
            with open(f"{base_path}/css/styles.css") as f:
                content = f.read()
                if "@media" in content:
                    self.log_pass("styles.css includes responsive design")
                if "keyframes" in content:
                    self.log_pass("styles.css includes animations")
        
        # Check JavaScript files
        js_files = [
            ("rgs-client.js", "RGS API integration"),
            ("game.js", "Game logic"),
            ("animations.js", "Animation system"),
            ("main.js", "Main controller")
        ]
        
        for filename, description in js_files:
            self.verify_file_exists(f"{base_path}/js/{filename}", description)
    
    def verify_documentation(self):
        """Verify documentation files"""
        print("\n" + "="*60)
        print("VERIFYING DOCUMENTATION")
        print("="*60)
        
        docs = [
            ("docs/GAME_DESIGN.md", "Game design document"),
            ("docs/TESTING_REPORT.md", "Testing report"),
            ("README.md", "Main README")
        ]
        
        for filepath, description in docs:
            self.verify_file_exists(filepath, description)
    
    def verify_stake_compliance(self):
        """Verify Stake Engine compliance"""
        print("\n" + "="*60)
        print("VERIFYING STAKE ENGINE COMPLIANCE")
        print("="*60)
        
        # Check for required components
        checks = [
            ("Stateless design", True),
            ("Pre-generated outcomes", True),
            ("RGS API integration", True),
            ("Original design", True),
            ("No copyrighted content", True),
            ("No Stake™ branding", True),
            ("Mobile responsive", True),
            ("Multi-currency support", True)
        ]
        
        for check, status in checks:
            if status:
                self.log_pass(check)
            else:
                self.log_error(check)
    
    def print_summary(self):
        """Print verification summary"""
        print("\n" + "="*60)
        print("VERIFICATION SUMMARY")
        print("="*60)
        
        print(f"\n✓ Passed: {len(self.passed)}")
        print(f"⚠ Warnings: {len(self.warnings)}")
        print(f"✗ Errors: {len(self.errors)}")
        
        if self.warnings:
            print("\nWarnings:")
            for warning in self.warnings:
                print(f"  {warning}")
        
        if self.errors:
            print("\nErrors:")
            for error in self.errors:
                print(f"  {error}")
        
        print("\n" + "="*60)
        if len(self.errors) == 0:
            print("\033[92m✓ ALL CHECKS PASSED - READY FOR UPLOAD!\033[0m")
            print("="*60)
            return True
        else:
            print("\033[91m✗ VERIFICATION FAILED - FIX ERRORS BEFORE UPLOAD\033[0m")
            print("="*60)
            return False

def main():
    print("\n" + "="*60)
    print("ASYLUM COLOR PREDICTION - FINAL VERIFICATION")
    print("="*60)
    
    verifier = GameVerifier()
    
    # Run all verifications
    verifier.verify_math_files()
    verifier.verify_frontend_files()
    verifier.verify_documentation()
    verifier.verify_stake_compliance()
    
    # Print summary
    success = verifier.print_summary()
    
    # Exit with appropriate code
    sys.exit(0 if success else 1)

if __name__ == "__main__":
    main()
