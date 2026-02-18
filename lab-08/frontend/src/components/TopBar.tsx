import { Button, Stack, Typography } from "@mui/material"
import { Link } from "react-router-dom"
import login from "../services/login"

interface TopBarProps {
  user?: { username: string } | null
  setUser: (user: { username: string } | null) => void
}

function TopBar({ user, setUser }: TopBarProps) {

  return (
    <Stack direction="row" p={1} gap={2}>
        <Typography>
          {user?.username || 'GUEST'}
        </Typography>
        {user ? (
          <Button sx={{ p: 0 }} onClick={async () => {
            await login.logout()
            setUser(null)
          }}>
            Logout
          </Button>
        ) : (
          <Button sx={{ p: 0 }}>
            <Link to="/login">Login</Link>
          </Button>
        )}
      </Stack>
  )
}

export default TopBar
