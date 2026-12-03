
import React from 'react'
import { Button, CardMedia, Divider, Typography } from '@mui/material'
import { CreditCard, Divide, Menu } from 'lucide-react'
import { Link } from 'react-router-dom'
import './Navigation.styles.scss'
function Navigation() {
  return (
    <div className="nav-bar">
      <Typography  variant="h5">
        <Link to="/">
          <CardMedia
            component="img"
            className="nav-logo"
            src="https://assets.nobroker.in/static/img/logos/nb_logo_new_trans.svg"
            alt="NoBroker-logo"
          />
        </Link>
      </Typography>

      <ul className="nav-link">
        <Button variant="outlined"  className='tution-logo'  >
          <CreditCard size={15} />
           Pay Tution Fees
        </Button>

        <Button className=''  variant="contained" color="success">
          For Property Owners
        </Button>

        <Button  className='signup-logo' variant="outlined">
          Sign Up
        </Button>
             <hr />
        <Button className='login-logo'  variant="outlined">
          Log in
        </Button>
  <hr />
        <Button className='menu-logo'  variant="outlined">
          <Menu size={18} /> 
          Menu
        </Button>
      </ul>
    </div>
  )
}

export default Navigation
