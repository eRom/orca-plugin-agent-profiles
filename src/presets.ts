// Modèles de fournisseurs proposés à la création : ils remplissent le formulaire, rien de plus.
// Le jeton reste une référence `$NOM` lue par le shell du terminal, jamais par le plugin.
import type { Provider } from './store'

export type ProviderPreset = Omit<Provider, 'id'> & { id: string }

/** Valeur du sélecteur quand on part d'un formulaire vide. */
export const CUSTOM_PRESET = 'custom'

export const PROVIDER_PRESETS: readonly ProviderPreset[] = [
  { id: 'ollama', name: 'Ollama', baseUrl: 'http://localhost:11434', token: 'ollama', extraEnv: {} },
  { id: 'openrouter', name: 'OpenRouter', baseUrl: 'https://openrouter.ai/api', token: '$OPENROUTER_API_KEY', extraEnv: {} },
  { id: 'oceantoken', name: 'OceanToken', baseUrl: 'https://api.oceantoken.ai', token: '$OCEANTOKEN_API_KEY', extraEnv: {} }
]

export function presetById(id: string): ProviderPreset | undefined {
  return PROVIDER_PRESETS.find((preset) => preset.id === id)
}
