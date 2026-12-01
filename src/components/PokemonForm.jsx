import { useState } from "react";
import Button from "./Button";
import Input from "./Input";
import TypeBadge from "./TypeBadge";
import { MAX_STAT, POKEMON_TYPES, STAT_KEYS, STAT_LABELS } from "../utils/pokemonOptions";

const emptyForm = {
  name: "",
  desc: "",
  avatar: "",
  background: "#e2e8f0",
  types: [],
  stats: { level: 1, hp: 50, mp: 50, attack: 50, speed: 50 },
};

export default function PokemonForm({ onSave, onCancel }) {
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const clearField = (name) => {
    setForm({ ...form, [name]: "" });
  };

  const toggleType = (type) => {
    const types = form.types.includes(type)
      ? form.types.filter((t) => t !== type)
      : [...form.types, type];
    setForm({ ...form, types });
  };

  const handleStat = (key, raw) => {
    const value = Math.min(MAX_STAT, Math.max(0, Number(raw) || 0));
    setForm({ ...form, stats: { ...form.stats, [key]: value } });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name.trim()) {
      setError("Name is required.");
      return;
    }
    if (form.types.length === 0) {
      setError("Pick at least one type.");
      return;
    }

    onSave({
      ...form,
      id: Date.now(),
      name: form.name.trim(),
      desc: form.desc.trim(),
      avatar: form.avatar.trim(),
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <label className="block text-sm font-medium">
        Name
        <Input
          variance="clear"
          name="name"
          value={form.name}
          onChange={handleChange}
          onClear={() => clearField("name")}
          placeholder="e.g. Pikachu"
          className="mt-1"
        />
      </label>

      <label className="block text-sm font-medium">
        Description
        <textarea
          name="desc"
          value={form.desc}
          onChange={handleChange}
          rows={3}
          placeholder="Short description"
          className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-matcha-leaf"
        />
      </label>

      <label className="block text-sm font-medium">
        Avatar (image URL)
        <Input
          variance="clear"
          name="avatar"
          value={form.avatar}
          onChange={handleChange}
          onClear={() => clearField("avatar")}
          placeholder="https://..."
          className="mt-1"
        />
      </label>

      <label className="flex items-center gap-3 text-sm font-medium">
        Background
        <input
          type="color"
          name="background"
          value={form.background}
          onChange={handleChange}
          className="h-9 w-14 cursor-pointer rounded border border-slate-300 bg-white p-0.5"
        />
      </label>

      <fieldset>
        <legend className="mb-2 text-sm font-medium">Types</legend>
        <div className="flex flex-wrap gap-3">
          {POKEMON_TYPES.map((type) => (
            <label key={type} className="flex cursor-pointer items-center gap-2">
              <input
                type="checkbox"
                checked={form.types.includes(type)}
                onChange={() => toggleType(type)}
              />
              <TypeBadge variance={type} />
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="mb-2 text-sm font-medium">Stats (0–{MAX_STAT})</legend>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {STAT_KEYS.map((key) => (
            <label key={key} className="block text-sm">
              {STAT_LABELS[key]}
              <Input
                type="number"
                min="0"
                max={MAX_STAT}
                value={form.stats[key]}
                onChange={(e) => handleStat(key, e.target.value)}
                className="mt-1"
              />
            </label>
          ))}
        </div>
      </fieldset>

      {error && (
        <p role="alert" className="text-sm text-red-600">
          {error}
        </p>
      )}

      <div className="flex justify-end gap-3">
        <Button type="button" variance="default" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" variance="positive">
          Save Pokémon
        </Button>
      </div>
    </form>
  );
}
