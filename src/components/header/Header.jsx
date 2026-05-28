import React from 'react'
import AppBar from '@mui/material/AppBar'
import Container from '@mui/material/Container'
import Toolbar from '@mui/material/Toolbar'
import Typography from '@mui/material/Typography'
import './Header.css'

function Header() {
  return (
    <AppBar position="fixed" className="app-header">
      <Container maxWidth="xl">
        <Toolbar disableGutters className="app-toolbar">
          <Typography variant="h6" component="div" className="app-title">
            Orangecity Softwares
          </Typography>
        </Toolbar>
      </Container>
    </AppBar>
  )
}

export default Header
