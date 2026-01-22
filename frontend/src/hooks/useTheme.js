import { useState, useEffect } from 'react'

export function useTheme() {
    const [theme, setTheme] = useState(() => {
        // Leer tema guardado o usar 'dark' por defecto
        try {
            const saved = localStorage.getItem('ds_theme')
            return saved || 'dark'
        } catch {
            return 'dark'
        }
    })

    useEffect(() => {
        // Aplicar tema al documento
        document.documentElement.setAttribute('data-theme', theme)

        // Guardar en localStorage
        try {
            localStorage.setItem('ds_theme', theme)
        } catch (error) {
            console.error('Error saving theme:', error)
        }
    }, [theme])

    const toggleTheme = () => {
        setTheme(prev => prev === 'dark' ? 'light' : 'dark')
    }

    const setLightTheme = () => setTheme('light')
    const setDarkTheme = () => setTheme('dark')

    return {
        theme,
        toggleTheme,
        setLightTheme,
        setDarkTheme,
        isDark: theme === 'dark'
    }
}