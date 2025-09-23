import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sun, Moon } from "lucide-react";

function Settings({
  darkMode,
  toggleDarkMode,
  refreshInterval,
  setRefreshInterval,
}: {
  darkMode: boolean;
  toggleDarkMode: () => void;
  refreshInterval: number;
  setRefreshInterval: (n: number) => void;
}) {
  return (
    <div>
      <h2>Settings</h2>
      <div>
        <Button onClick={toggleDarkMode}>
          {darkMode ? <Sun /> : <Moon />}
          {darkMode ? "Light Mode" : "Dark Mode"}
        </Button>
      </div>
      <div>
        <label>Refresh Interval (seconds)</label>
        <input
          type="number"
          value={refreshInterval}
          onChange={(e) => setRefreshInterval(Number(e.target.value))}
          min={1}
          max={10}
        />
      </div>
    </div>
  );
}

export default Settings;
