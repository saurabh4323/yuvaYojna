"use client"
import axios from 'axios'
import React from 'react'
import { useEffect } from 'react'

export default function page() {
  useEffect(()=>{
const response = axios.get('https://api.myscheme.gov.in/search/v5/schemes?lang=en&q=%5B%5D&keyword=&sort=&from=10&size=10')
console.log(response)

  },[])
  return (
    <div>
      <h1>Scheme List</h1>
    </div>
  )
}
