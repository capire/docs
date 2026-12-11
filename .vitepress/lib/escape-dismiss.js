// Dismisses a visible preview on Escape regardless of keyboard focus location.
export function escapeDismiss(target, visible, close) {
    const handler = event => {
        if (event.key === 'Escape' && visible()) close()
    }
    target.addEventListener('keydown', handler)
    return () => target.removeEventListener('keydown', handler)
}
