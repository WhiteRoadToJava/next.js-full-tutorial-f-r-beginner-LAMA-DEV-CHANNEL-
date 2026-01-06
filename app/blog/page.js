
import React from 'react'
import styles from './page.module.css'
import Link from 'next/link'
import Image from 'next/image'



async function getData() {
  const res = await fetch('https://jsonplaceholder.typicode.com/posts')

  if (!res.ok) {
    throw new Error('Failed to fetch data')
  }
  return res.json()
}

const data = await getData()


const Blog = () => {
  return (
    <div className={styles.mainContainer}>
      {data.map((item) => (
        <div key={item.id} className={styles.container}>
          <Link href='#' className={styles.container}>
            <div className={styles.imageContainer}>
              <Image
                className={styles.image}
                src = {'https://picsum.photos/400/250?random=' + item.id}
                height={250}
                width={400}
                alt=''
              />
            </div>
            <div className={styles.content}>
              <h1 className={styles.title}>{item.title}</h1>
              <p className={styles.desc}>{item.body}</p>
            </div>
          </Link>
        </div>
      ))}
    </div>


  )
}

export default Blog
