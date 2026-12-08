type ClangFormat = typeof import("@wasm-fmt/clang-format/vite")

let wasmModule: ClangFormat | null = null
let initPromise: Promise<void> | null = null

function ensureLoaded() {
  if (wasmModule) return

  // If already loading, wait for the existing promise
  if (initPromise) return initPromise

  initPromise = (async () => {
    const mod = await import("@wasm-fmt/clang-format/vite")

    // Initialize the WASM
    await mod.default()

    wasmModule = mod
  })()

  return initPromise
}

export const formatCode = async (code: string, config: string): Promise<string> => {
  try {
    await ensureLoaded()

    return wasmModule!.format(code, "main.cpp", config)
  } catch (error) {
    console.error("Formatting failed:", error)
    return code
  }
}
