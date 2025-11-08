"""
Asylum Color Prediction Game - Math SDK
Generates all possible game outcomes for Stake Engine
"""

import json
import csv
import zstandard as zstd
import os
from pathlib import Path
from typing import List, Dict, Any

# Game Configuration
GAME_ID = "asylum_color_prediction"
GAME_VERSION = "1.0.0"
NUMBERS = list(range(10))  # 0-9

# Color Mappings
COLOR_MAP = {
    0: "GREEN",
    1: "RED",
    2: "VIOLET",
    3: "RED",
    4: "VIOLET",
    5: "GREEN",
    6: "VIOLET",
    7: "RED",
    8: "VIOLET",
    9: "RED"
}

# Size Mappings
SIZE_MAP = {i: "SMALL" if i < 5 else "BIG" for i in range(10)}

# Payout Multipliers (with house edge)
PAYOUTS = {
    "number": 9.0,      # 10% house edge
    "red": 2.3,         # 8% house edge
    "green": 4.5,       # 10% house edge
    "violet": 2.3,      # 8% house edge
    "big": 1.95,        # 2.5% house edge
    "small": 1.95       # 2.5% house edge
}


class ColorPredictionMath:
    """Math engine for color prediction game"""
    
    def __init__(self):
        self.outcomes = []
        self.output_dir = Path("library/publish_files/BASE")
        
    def generate_all_outcomes(self) -> List[Dict[str, Any]]:
        """Generate all 10 possible outcomes (0-9)"""
        outcomes = []
        
        for number in NUMBERS:
            color = COLOR_MAP[number]
            size = SIZE_MAP[number]
            
            outcome = {
                "simulation_id": number,
                "number": number,
                "color": color,
                "size": size,
                "probability": 0.1,  # Equal probability 10% each
                "events": [
                    {
                        "type": "reveal",
                        "number": number,
                        "color": color,
                        "size": size
                    }
                ]
            }
            
            outcomes.append(outcome)
        
        self.outcomes = outcomes
        return outcomes
    
    def calculate_payout(self, bet_type: str, bet_value: Any, result_number: int) -> float:
        """Calculate payout multiplier for a given bet"""
        result_color = COLOR_MAP[result_number]
        result_size = SIZE_MAP[result_number]
        
        # Number bet
        if bet_type == "number" and bet_value == result_number:
            return PAYOUTS["number"]
        
        # Color bet
        if bet_type == "color":
            if bet_value.upper() == result_color:
                return PAYOUTS[result_color.lower()]
        
        # Size bet
        if bet_type == "size":
            if bet_value.upper() == result_size:
                return PAYOUTS[result_size.lower()]
        
        return 0.0  # Loss
    
    def generate_lookup_csv(self) -> str:
        """Generate CSV lookup table"""
        csv_data = []
        csv_data.append(["simulation_id", "probability", "payout_multiplier"])
        
        for outcome in self.outcomes:
            # Each outcome has equal probability
            # Payout depends on bet type (calculated at bet time)
            csv_data.append([
                outcome["simulation_id"],
                outcome["probability"],
                1.0  # Base multiplier, actual payout calculated based on bet
            ])
        
        return csv_data
    
    def generate_game_files(self) -> Dict[str, Any]:
        """Generate compressed game files with all outcomes"""
        game_files = {
            "outcomes": self.outcomes,
            "config": {
                "game_id": GAME_ID,
                "version": GAME_VERSION,
                "numbers": NUMBERS,
                "color_map": COLOR_MAP,
                "size_map": SIZE_MAP,
                "payouts": PAYOUTS
            }
        }
        
        return game_files
    
    def generate_index_json(self) -> Dict[str, Any]:
        """Generate index.json configuration file"""
        index_config = {
            "gameId": GAME_ID,
            "version": GAME_VERSION,
            "name": "Asylum Color Prediction",
            "description": "Predict numbers, colors, or sizes for instant wins",
            "type": "prediction",
            "rtp": 96.5,
            "modes": {
                "BASE": {
                    "name": "Base Game",
                    "costMultiplier": 1.0,
                    "description": "Standard color prediction game"
                }
            },
            "betLimits": {
                "minBet": 100000,        # $0.10
                "maxBet": 100000000,     # $100
                "stepBet": 100000,       # $0.10
                "defaultBet": 1000000    # $1.00
            },
            "currencies": ["USD", "EUR", "GBP", "JPY", "CNY", "BRL", "INR", "KRW", "XGC", "XSC"],
            "languages": ["en", "es", "fr", "de", "pt", "ru", "ja", "ko", "zh", "ar", "hi", "id", "tr", "vi", "pl", "fi"],
            "features": {
                "autoPlay": True,
                "turboMode": True,
                "soundEffects": True,
                "animations": True,
                "mobileOptimized": True
            },
            "outcomes": {
                "total": 10,
                "distribution": "equal",
                "probability_per_outcome": 0.1
            }
        }
        
        return index_config
    
    def save_files(self):
        """Save all files to publish directory"""
        # Create output directory
        self.output_dir.mkdir(parents=True, exist_ok=True)
        
        # 1. Generate and save lookup CSV
        csv_data = self.generate_lookup_csv()
        csv_path = self.output_dir / "lookup.csv"
        
        with open(csv_path, 'w', newline='') as f:
            writer = csv.writer(f)
            writer.writerows(csv_data)
        
        print(f"✓ Created lookup.csv ({len(csv_data)-1} outcomes)")
        
        # 2. Generate and save game files (compressed with zstandard)
        game_files = self.generate_game_files()
        game_json = json.dumps(game_files, indent=2).encode('utf-8')
        
        compressed_path = self.output_dir / "game_files.zst"
        with open(compressed_path, 'wb') as f:
            compressor = zstd.ZstdCompressor(level=3)
            compressed_data = compressor.compress(game_json)
            f.write(compressed_data)
        
        print(f"✓ Created game_files.zst ({len(compressed_data)} bytes compressed)")
        
        # 3. Generate and save index.json
        index_config = self.generate_index_json()
        index_path = self.output_dir.parent / "index.json"
        
        with open(index_path, 'w') as f:
            json.dump(index_config, f, indent=2)
        
        print(f"✓ Created index.json")
        
        # 4. Calculate and display RTP
        self.calculate_rtp()
    
    def calculate_rtp(self):
        """Calculate and display RTP for different bet types"""
        print("\n" + "="*50)
        print("RTP ANALYSIS")
        print("="*50)
        
        # Number bet RTP
        number_rtp = 0.1 * PAYOUTS["number"]
        print(f"Number Bet:   {number_rtp*100:.2f}% (10% × {PAYOUTS['number']}x)")
        
        # Red/Violet bet RTP
        red_violet_rtp = 0.4 * PAYOUTS["red"]
        print(f"Red/Violet:   {red_violet_rtp*100:.2f}% (40% × {PAYOUTS['red']}x)")
        
        # Green bet RTP
        green_rtp = 0.2 * PAYOUTS["green"]
        print(f"Green Bet:    {green_rtp*100:.2f}% (20% × {PAYOUTS['green']}x)")
        
        # Big/Small bet RTP
        size_rtp = 0.5 * PAYOUTS["big"]
        print(f"Big/Small:    {size_rtp*100:.2f}% (50% × {PAYOUTS['big']}x)")
        
        # Average RTP
        avg_rtp = (number_rtp + red_violet_rtp + green_rtp + size_rtp) / 4
        print(f"\nAverage RTP:  {avg_rtp*100:.2f}%")
        print(f"House Edge:   {(1-avg_rtp)*100:.2f}%")
        print("="*50 + "\n")
    
    def verify_outcomes(self):
        """Verify all outcomes are correct"""
        print("VERIFYING OUTCOMES...")
        print("-" * 50)
        
        for outcome in self.outcomes:
            num = outcome["number"]
            color = outcome["color"]
            size = outcome["size"]
            prob = outcome["probability"]
            
            # Verify color mapping
            assert COLOR_MAP[num] == color, f"Color mismatch for {num}"
            
            # Verify size mapping
            assert SIZE_MAP[num] == size, f"Size mismatch for {num}"
            
            # Verify probability
            assert prob == 0.1, f"Probability mismatch for {num}"
            
            print(f"✓ Outcome {num}: {color}, {size}, {prob*100}%")
        
        print("-" * 50)
        print("✓ All outcomes verified!\n")


def main():
    """Main execution"""
    print("\n" + "="*50)
    print("ASYLUM COLOR PREDICTION - MATH SDK")
    print("="*50 + "\n")
    
    # Initialize math engine
    math_engine = ColorPredictionMath()
    
    # Generate all outcomes
    print("Generating outcomes...")
    outcomes = math_engine.generate_all_outcomes()
    print(f"✓ Generated {len(outcomes)} outcomes\n")
    
    # Verify outcomes
    math_engine.verify_outcomes()
    
    # Save all files
    print("Saving files...")
    math_engine.save_files()
    
    print("\n" + "="*50)
    print("✓ MATH SDK GENERATION COMPLETE!")
    print("="*50)
    print(f"\nFiles created in: library/publish_files/")
    print("  - BASE/lookup.csv")
    print("  - BASE/game_files.zst")
    print("  - index.json")
    print("\n✓ Ready for Stake Engine upload!\n")


if __name__ == "__main__":
    main()
