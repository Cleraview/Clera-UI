import { useState } from 'react'
import { createRoot } from 'react-dom/client'
import { Button, Dialog } from '@clera/ui'
import { ThemeProvider } from '@clera/ui/theme'
import '@clera/ui/styles.css'

const App = () => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <ThemeProvider>
      <Button onClick={() => setIsOpen(true)}>Open dialog</Button>
      <Dialog
        open={isOpen}
        onOpenChange={setIsOpen}
        title="Packed dialog"
        description="Rendered from the tarball."
      >
        <Dialog.Content>
          <p>Content</p>
        </Dialog.Content>
      </Dialog>
    </ThemeProvider>
  )
}

createRoot(document.getElementById('root')).render(<App />)
