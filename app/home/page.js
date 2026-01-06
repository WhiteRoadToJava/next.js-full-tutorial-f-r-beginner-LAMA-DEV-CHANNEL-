import React from 'react'
import Image from 'next/image'
import styles from './page.module.css'
import hero from '../../public/hero.png'




const page = () => {
        return (
                <div>
                        <div className={styles.texts}></div>
                        Home
                        <Image src={hero} alt='' className={styles.img} />
                </div>
        )
}

export default page
