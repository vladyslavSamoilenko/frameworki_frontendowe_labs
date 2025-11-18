import React from "react";
import Navbar from 'react-bootstrap/Navbar';
import Nav from 'react-bootstrap/Nav';
import Container from 'react-bootstrap/Container';
import { NavLink } from "react-router";


function NavBarMenuApp() {
    return (
    <Navbar bg="light" expand="lg" className="border-bottom">
      <Container>
        <NavLink to="/home" className="navbar-brand">
          Moja Aplikacja
        </NavLink>

        <Navbar.Toggle aria-controls="main-navbar" />
        <Navbar.Collapse id="main-navbar">
          <Nav className="me-auto">
            <NavLink to="/lab01" className="nav-link">
              Laboratorium 1
            </NavLink>
            <NavLink to="/lab02" className="nav-link">
              Laboratorium 2
            </NavLink>
            <NavLink to="/lab03" className="nav-link">
              Laboratorium 3
            </NavLink>
            <NavLink to="/lab04" className="nav-link">
              Laboratorium 4
            </NavLink>
            <NavLink to="/lab05Hooks" className="nav-link">
              Laboratorium 5 - Hooks
            </NavLink>
            <NavLink to="/lab05" className="nav-link">
              Laboratorium 5
            </NavLink>
            
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
    );
}


export default NavBarMenuApp;