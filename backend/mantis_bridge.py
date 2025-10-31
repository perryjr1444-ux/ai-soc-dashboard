"""
Mantis MCP Bridge - Real-time attack data integration
Reads Mantis MCP attack statistics and provides them to AI-SOC
"""

import json
import os
from pathlib import Path
from datetime import datetime
from typing import Dict, List, Optional

class MantisBridge:
    """Bridge to Mantis MCP attack statistics"""

    def __init__(self, mantis_log_path: Optional[str] = None):
        """Initialize Mantis bridge with log path"""
        if mantis_log_path:
            self.stats_file = Path(mantis_log_path) / "attack-stats.jsonl"
        else:
            # Check environment variable first (for Docker)
            mantis_env = os.getenv("MANTIS_LOGS_PATH")
            if mantis_env:
                possible_paths = [Path(mantis_env) / "attack-stats.jsonl"]
            else:
                # Default path - try common locations
                home = Path.home()
                possible_paths = [
                    home / "claude" / "mantis-mcp-server" / "logs" / "attack-stats.jsonl",
                    home / "mantis-mcp-server" / "logs" / "attack-stats.jsonl",
                    Path("/var/log/mantis/attack-stats.jsonl"),
                    Path("/mantis-logs/attack-stats.jsonl"),  # Docker volume mount
                ]

            self.stats_file = None
            for path in possible_paths:
                if path.exists():
                    self.stats_file = path
                    break

        self.last_read_position = 0
        self._cache = {
            "total_attacks": 0,
            "llm_attacks": 0,
            "human_attacks": 0,
            "attacks_blocked": 0,
            "tarpit_active": False,
            "api_calls_burned": 0,
            "cost_to_attacker": 0.0,
            "defense_success_rate": 0.0,
            "recent_sessions": []
        }

    def is_available(self) -> bool:
        """Check if Mantis stats are available"""
        return self.stats_file is not None and self.stats_file.exists()

    def get_stats(self) -> Dict:
        """Get current Mantis defense statistics"""
        if not self.is_available():
            return self._get_fallback_stats()

        try:
            # Read new entries since last read
            new_entries = self._read_new_entries()

            if new_entries:
                self._update_cache(new_entries)

            return {
                "attacks_detected": self._cache["total_attacks"],
                "attacks_blocked": self._cache["attacks_blocked"],
                "llm_attacks": self._cache["llm_attacks"],
                "human_attacks": self._cache["human_attacks"],
                "tarpit_active": self._cache["tarpit_active"],
                "api_calls_burned": self._cache["api_calls_burned"],
                "cost_to_attacker": round(self._cache["cost_to_attacker"], 2),
                "defense_success_rate": round(self._cache["defense_success_rate"], 2),
                "timestamp": datetime.utcnow().isoformat(),
                "data_source": "mantis_mcp_real"
            }

        except Exception as e:
            print(f"Error reading Mantis stats: {e}")
            return self._get_fallback_stats()

    def _read_new_entries(self) -> List[Dict]:
        """Read new entries from JSONL file"""
        if not self.stats_file:
            return []

        entries = []
        try:
            with open(self.stats_file, 'r') as f:
                f.seek(self.last_read_position)
                for line in f:
                    if line.strip():
                        try:
                            entries.append(json.loads(line))
                        except json.JSONDecodeError:
                            continue
                self.last_read_position = f.tell()
        except Exception as e:
            print(f"Error reading stats file: {e}")

        return entries

    def _update_cache(self, entries: List[Dict]):
        """Update cache with new attack entries"""
        for entry in entries:
            # Update totals
            self._cache["total_attacks"] += 1

            # Classify attack type (note: JSON uses "isLLM" not "is_llm_attack")
            if entry.get("isLLM", False):
                self._cache["llm_attacks"] += 1
            else:
                self._cache["human_attacks"] += 1

            # Update blocked count (note: JSON uses "defenseSuccess" not "blocked")
            if entry.get("defenseSuccess", False):
                self._cache["attacks_blocked"] += 1

            # Update tarpit info
            tarpit_active = entry.get("tarpit_activated", False) or entry.get("patterns", []) and "tarpit" in str(entry.get("patterns", []))
            if tarpit_active:
                self._cache["tarpit_active"] = True
                # Estimate API calls based on attack complexity
                api_calls = entry.get("api_calls_wasted", 50)
                self._cache["api_calls_burned"] += api_calls
                self._cache["cost_to_attacker"] += api_calls * 0.01  # $0.01 per call estimate

            # Keep recent sessions (last 10)
            self._cache["recent_sessions"].append(entry)
            if len(self._cache["recent_sessions"]) > 10:
                self._cache["recent_sessions"] = self._cache["recent_sessions"][-10:]

        # Calculate success rate
        if self._cache["total_attacks"] > 0:
            self._cache["defense_success_rate"] = (
                self._cache["attacks_blocked"] / self._cache["total_attacks"]
            )

    def _get_fallback_stats(self) -> Dict:
        """Return fallback stats when Mantis data unavailable"""
        return {
            "attacks_detected": 0,
            "attacks_blocked": 0,
            "llm_attacks": 0,
            "human_attacks": 0,
            "tarpit_active": False,
            "api_calls_burned": 0,
            "cost_to_attacker": 0.0,
            "defense_success_rate": 0.0,
            "timestamp": datetime.utcnow().isoformat(),
            "data_source": "unavailable"
        }

    def get_recent_attacks(self, limit: int = 10) -> List[Dict]:
        """Get recent attack sessions"""
        if not self.is_available():
            return []

        return self._cache["recent_sessions"][-limit:]


# Global instance
_mantis_bridge = None

def get_mantis_bridge() -> MantisBridge:
    """Get or create global Mantis bridge instance"""
    global _mantis_bridge
    if _mantis_bridge is None:
        _mantis_bridge = MantisBridge()
    return _mantis_bridge
