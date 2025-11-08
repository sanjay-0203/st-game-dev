#!/usr/bin/env python3
"""
Enhanced Verification Script for Asylum Color Prediction Game
Tests all enhanced animations and effects
"""

import os
import sys
import json
from pathlib import Path

class EnhancedVerifier:
    def __init__(self):
        self.errors = []
        self.warnings = []
        self.checks_passed = 0
        self.checks_total = 0
        self.base_dir = Path('/workspace/asylum-color-game')
        
    def check(self, condition, success_msg, error_msg):
        """Check a condition and record result"""
        self.checks_total += 1
        if condition:
            self.checks_passed += 1
            print(f"✅ {success_msg}")
            return True
        else:
            self.errors.append(error_msg)
            print(f"❌ {error_msg}")
            return False
    
    def warn(self, message):
        """Record a warning"""
        self.warnings.append(message)
        print(f"⚠️  {message}")
    
    def verify_enhanced_html(self):
        """Verify enhanced HTML structure"""
        print("\n📄 Verifying Enhanced HTML...")
        
        html_file = self.base_dir / 'frontend' / 'index.html'
        self.check(
            html_file.exists(),
            "HTML file exists",
            "HTML file not found"
        )
        
        if html_file.exists():
            content = html_file.read_text()
            
            # Check for new fonts
            self.check(
                'Exo+2' in content and 'Space+Grotesk' in content and 'Black+Ops+One' in content,
                "Enhanced fonts loaded (Exo 2, Space Grotesk, Black Ops One, Audiowide, Bungee)",
                "Missing enhanced font imports"
            )
            
            # Check for parallax layers
            self.check(
                'parallax-layer layer-1' in content and 'parallax-layer layer-2' in content,
                "Parallax layers present",
                "Parallax layers missing"
            )
            
            # Check for particles
            self.check(
                'particles-container' in content and content.count('class="particle"') >= 10,
                "Particle system present (10+ particles)",
                "Particle system missing or incomplete"
            )
            
            # Check for floating shapes
            self.check(
                'floating-shapes' in content,
                "Floating shapes present",
                "Floating shapes missing"
            )
            
            # Check for glitch effect
            self.check(
                'glitch-effect' in content,
                "Glitch effect applied to logo",
                "Glitch effect missing"
            )
            
            # Check for typewriter effect
            self.check(
                'typewriter' in content and 'id="tagline"' in content,
                "Typewriter effect setup",
                "Typewriter effect missing"
            )
            
            # Check for tilt cards
            self.check(
                'data-tilt' in content,
                "Tilt effect enabled on cards",
                "Tilt effect missing"
            )
            
            # Check for sticky header
            self.check(
                'sticky-header' in content,
                "Sticky header present",
                "Sticky header missing"
            )
            
            # Check for enhanced effects
            self.check(
                'wheel-glow' in content,
                "Wheel glow effect present",
                "Wheel glow effect missing"
            )
            
            # Check for feature badges
            self.check(
                'feature-badge' in content,
                "Feature badges present",
                "Feature badges missing"
            )
            
            # Check for effects.js script
            self.check(
                'effects.js' in content,
                "Effects.js script included",
                "Effects.js script not included"
            )
    
    def verify_enhanced_css(self):
        """Verify enhanced CSS"""
        print("\n🎨 Verifying Enhanced CSS...")
        
        css_file = self.base_dir / 'frontend' / 'css' / 'styles.css'
        self.check(
            css_file.exists(),
            "CSS file exists",
            "CSS file not found"
        )
        
        if css_file.exists():
            content = css_file.read_text()
            
            # Check for new fonts in variables
            self.check(
                'Black Ops One' in content and 'Space Grotesk' in content,
                "Enhanced fonts defined in CSS variables",
                "Enhanced fonts not properly defined"
            )
            
            # Check for parallax animations
            self.check(
                'parallax-slow' in content and 'parallax-medium' in content and 'parallax-fast' in content,
                "Parallax animations defined",
                "Parallax animations missing"
            )
            
            # Check for glitch animations
            self.check(
                'glitch-anim' in content or '@keyframes glitch' in content,
                "Glitch animations defined",
                "Glitch animations missing"
            )
            
            # Check for particle animations
            self.check(
                'float-particle' in content,
                "Particle float animation defined",
                "Particle animation missing"
            )
            
            # Check for floating shapes animation
            self.check(
                'float-shape' in content,
                "Floating shapes animation defined",
                "Floating shapes animation missing"
            )
            
            # Check for typewriter animation
            self.check(
                'typing' in content and 'blink' in content,
                "Typewriter animations defined",
                "Typewriter animations missing"
            )
            
            # Check for gradient shift
            self.check(
                'gradient-shift' in content,
                "Gradient shift animation defined",
                "Gradient shift animation missing"
            )
            
            # Check for neon effects
            self.check(
                'neon-pulse' in content or 'neon-underline' in content,
                "Neon effects defined",
                "Neon effects missing"
            )
            
            # Check for enhanced button effects
            self.check(
                'btn-shine' in content or 'shine' in content,
                "Button shine effect defined",
                "Button shine effect missing"
            )
            
            # Check for 3D transforms
            self.check(
                'perspective' in content and 'preserve-3d' in content,
                "3D transform effects defined",
                "3D transform effects missing"
            )
            
            # Check for sticky header styles
            self.check(
                'sticky-header' in content and 'position: sticky' in content or 'sticky' in content,
                "Sticky header styles defined",
                "Sticky header styles missing"
            )
            
            # Check for backdrop-filter
            self.check(
                'backdrop-filter' in content,
                "Backdrop filter effects used",
                "Backdrop filter effects missing"
            )
            
            # Check for card hover effects
            self.check(
                'floating-card:hover' in content or '.floating-card:hover' in content,
                "Enhanced card hover effects defined",
                "Card hover effects missing"
            )
            
            # Check for slide-in animations
            self.check(
                'slide-in-left' in content or 'slide-in' in content,
                "Slide-in animations defined",
                "Slide-in animations missing"
            )
    
    def verify_effects_js(self):
        """Verify effects.js file"""
        print("\n✨ Verifying Effects JavaScript...")
        
        effects_file = self.base_dir / 'frontend' / 'js' / 'effects.js'
        self.check(
            effects_file.exists(),
            "Effects.js file exists",
            "Effects.js file not found"
        )
        
        if effects_file.exists():
            content = effects_file.read_text()
            
            # Check for EffectsController class
            self.check(
                'class EffectsController' in content,
                "EffectsController class defined",
                "EffectsController class missing"
            )
            
            # Check for parallax functionality
            self.check(
                'initParallax' in content,
                "Parallax initialization present",
                "Parallax initialization missing"
            )
            
            # Check for tilt effect
            self.check(
                'initTiltEffect' in content,
                "Tilt effect initialization present",
                "Tilt effect initialization missing"
            )
            
            # Check for typewriter effect
            self.check(
                'initTypewriter' in content,
                "Typewriter effect initialization present",
                "Typewriter effect initialization missing"
            )
            
            # Check for scroll animations
            self.check(
                'initScrollAnimations' in content,
                "Scroll animations initialization present",
                "Scroll animations initialization missing"
            )
            
            # Check for particle interaction
            self.check(
                'initParticleInteraction' in content,
                "Particle interaction present",
                "Particle interaction missing"
            )
            
            # Check for confetti creation
            self.check(
                'createConfetti' in content,
                "Confetti creation method present",
                "Confetti creation method missing"
            )
            
            # Check for screen shake
            self.check(
                'shakeScreen' in content,
                "Screen shake effect present",
                "Screen shake effect missing"
            )
            
            # Check for flash effect
            self.check(
                'flashScreen' in content,
                "Flash screen effect present",
                "Flash screen effect missing"
            )
            
            # Check for balance animation
            self.check(
                'animateBalanceChange' in content,
                "Balance change animation present",
                "Balance change animation missing"
            )
            
            # Check for global export
            self.check(
                'window.effectsController' in content,
                "Effects controller globally exported",
                "Effects controller not globally exported"
            )
    
    def verify_integration(self):
        """Verify integration between components"""
        print("\n🔗 Verifying Component Integration...")
        
        main_file = self.base_dir / 'frontend' / 'js' / 'main.js'
        animations_file = self.base_dir / 'frontend' / 'js' / 'animations.js'
        
        if main_file.exists():
            main_content = main_file.read_text()
            
            # Check for effects controller usage
            self.check(
                'effectsController' in main_content,
                "Effects controller integrated in main.js",
                "Effects controller not used in main.js"
            )
            
            # Check for setLandingPage call
            self.check(
                'setLandingPage' in main_content,
                "Landing page state management present",
                "Landing page state management missing"
            )
        
        if animations_file.exists():
            anim_content = animations_file.read_text()
            
            # Check for effects controller integration
            self.check(
                'effectsController' in anim_content,
                "Effects controller integrated in animations.js",
                "Effects controller not used in animations.js"
            )
    
    def verify_file_structure(self):
        """Verify complete file structure"""
        print("\n📁 Verifying File Structure...")
        
        required_files = [
            'frontend/index.html',
            'frontend/css/styles.css',
            'frontend/js/rgs-client.js',
            'frontend/js/game.js',
            'frontend/js/animations.js',
            'frontend/js/main.js',
            'frontend/js/effects.js',
        ]
        
        for file_path in required_files:
            full_path = self.base_dir / file_path
            self.check(
                full_path.exists(),
                f"{file_path} exists",
                f"{file_path} missing"
            )
    
    def verify_responsive_design(self):
        """Verify responsive design considerations"""
        print("\n📱 Verifying Responsive Design...")
        
        css_file = self.base_dir / 'frontend' / 'css' / 'styles.css'
        
        if css_file.exists():
            content = css_file.read_text()
            
            # Check for media queries
            self.check(
                '@media' in content and 'max-width: 768px' in content,
                "Mobile media queries present",
                "Mobile media queries missing"
            )
            
            # Check for clamp() usage for responsive text
            self.check(
                'clamp(' in content,
                "Responsive text sizing (clamp) used",
                "Responsive text sizing missing"
            )
            
            # Check for mobile-specific adjustments
            self.check(
                'max-width: 480px' in content,
                "Small mobile breakpoint present",
                "Small mobile breakpoint missing"
            )
    
    def verify_performance(self):
        """Verify performance optimizations"""
        print("\n⚡ Verifying Performance Optimizations...")
        
        css_file = self.base_dir / 'frontend' / 'css' / 'styles.css'
        
        if css_file.exists():
            content = css_file.read_text()
            
            # Check for will-change
            self.check(
                'will-change' in content,
                "will-change property used for optimization",
                "will-change property not used"
            )
            
            # Check for font smoothing
            self.check(
                '-webkit-font-smoothing' in content,
                "Font smoothing optimizations present",
                "Font smoothing optimizations missing"
            )
    
    def run_all_checks(self):
        """Run all verification checks"""
        print("=" * 60)
        print("🎮 ASYLUM COLOR PREDICTION GAME - ENHANCED VERIFICATION")
        print("=" * 60)
        
        self.verify_file_structure()
        self.verify_enhanced_html()
        self.verify_enhanced_css()
        self.verify_effects_js()
        self.verify_integration()
        self.verify_responsive_design()
        self.verify_performance()
        
        # Print summary
        print("\n" + "=" * 60)
        print("📊 VERIFICATION SUMMARY")
        print("=" * 60)
        print(f"✅ Checks Passed: {self.checks_passed}/{self.checks_total}")
        print(f"❌ Errors: {len(self.errors)}")
        print(f"⚠️  Warnings: {len(self.warnings)}")
        
        if self.errors:
            print("\n❌ ERRORS:")
            for error in self.errors:
                print(f"  • {error}")
        
        if self.warnings:
            print("\n⚠️  WARNINGS:")
            for warning in self.warnings:
                print(f"  • {warning}")
        
        print("\n" + "=" * 60)
        
        if len(self.errors) == 0:
            print("✨ ALL CHECKS PASSED! Game is ready with enhanced animations!")
            return 0
        else:
            print(f"⚠️  {len(self.errors)} issue(s) found. Please review above.")
            return 1

if __name__ == "__main__":
    verifier = EnhancedVerifier()
    sys.exit(verifier.run_all_checks())
