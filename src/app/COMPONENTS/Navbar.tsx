import Link from 'next/link'
import React from 'react'

const Navbar = () => {
  return (
    <div>
      <pre>
        <Link href ="/"> HOME</Link> <Link href="/about"> ABOUT</Link> <Link href="/contact"> CONTACT</Link>
      </pre>
    </div>
  )
}

export default Navbar
