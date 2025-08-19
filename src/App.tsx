import styles from './categories.styles.module.scss'



function App() {
    const categories = [
    {
      id: 1,
      title: 'Hats',
    },
    {
      id: 2,
      title: 'Jackets',
    },
    {
      id: 3,
      title: 'Sneakers',
    },
    {
      id: 4,
      title: 'Womens',
    },
    {
      id: 5,
      title: 'Mens',
    },
  ];

  return (
    <>
   <div className={styles.categoriesContainer}>
    {categories.map((category) => (
      <div className={styles.categoryContainer} key={category.id}>
        <div className={styles.backgroundImage}>
          <img src="https://images.unsplash.com/photo-1523275335684-37898b6c077c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80" alt="" />
        </div>
        <div className={styles.categoryBodyContainer}>
          <h2>{category.title}</h2>
          <p>Shop now</p>
        </div>
    </div>
    ))}

   </div>
    </>
  )
}

export default App
