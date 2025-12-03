import * as React from 'react';
import Typography from '@mui/material/Typography';
import Breadcrumbs from '@mui/material/Breadcrumbs';
import { Link } from 'react-router-dom';

function handleClick(event) {
  event.preventDefault();
  console.info('You clicked a breadcrumb.');
}

export default function BasicBreadcrumbs() {
  return (
    <div role="presentation" onClick={handleClick}>
      <Breadcrumbs aria-label="breadcrumb">
        <Link to={'/'} underline="hover" color="inherit" >
          Home
        </Link>
        <Link to={'/about'}
          underline="hover"
          color="inherit"
          onClick={handleClick}
         >
          About
        </Link>
      </Breadcrumbs>
    </div>
  );
}
