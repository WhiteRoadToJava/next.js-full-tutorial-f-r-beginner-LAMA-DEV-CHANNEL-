'use client'


import React, { useEffect, useState } from 'react'


const Dashboard = () => {
  const [data, setData] = useState([])
  const [err, setErr] = useState(false)
  const [loading, setLoading] = useState(false)


  useEffect(() => {
    // Simulate data fetching
    const getData = async () => {
      setLoading(true)
      const response = await fetch('https://jsonplaceholder.typicode.com/posts',
        {
          cache: 'no-store',
        });
      if (!response.ok) {
        setErr(true)
      }

      const data = await response.json()

      setData(data)
      setLoading(false)
    }
    getData()
  }, [])

  console.log(data)
  return (
    <div>

    </div>
  )
}

export default Dashboard
