let pyodide = null

export const initPyodide = async () => {
  if (pyodide) return pyodide
  
  try {
    pyodide = await loadPyodide({
      indexURL: 'https://cdn.jsdelivr.net/pyodide/v0.25.0/full/'
    })
    return pyodide
  } catch (error) {
    console.error('Failed to load Pyodide:', error)
    throw error
  }
}

export const runPythonCode = async (code) => {
  try {
    const py = await initPyodide()
    
    // Redirect stdout to capture print statements
    py.runPython(`
import sys
from io import StringIO

sys.stdout = StringIO()
    `)
    
    // Run the user's code
    py.runPython(code)
    
    // Get the output
    const output = py.runPython('sys.stdout.getvalue()')
    return output || 'Код выполнен успешно (нет вывода)'
  } catch (error) {
    throw new Error(error.message)
  }
}
