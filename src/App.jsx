import React from "react"

import './App.css'

import Header from "./components/Header"
import GameMessage from "./components/GameMessage"

export default function Hangman() {
    return (
        <main>
            <Header />
            <GameMessage />
            Game goes here
        </main>
    )
}
