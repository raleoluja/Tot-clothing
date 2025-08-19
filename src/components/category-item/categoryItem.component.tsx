import styles from './categoryItem.styles.module.scss'
import type { Category } from '../../types/category'

const CategoryItem = ({category}: {category: Category}) => {
  const { title, imageUrl } = category
  return (
      <div className={styles.categoryContainer} >
        <div className={styles.backgroundImage} style={{ backgroundImage: `url(${imageUrl})` }}>
        </div>
        <div className={styles.categoryBodyContainer}>
          <h2>{title}</h2>
          <p>Shop now</p>
        </div>
      </div>
  )
}

export default CategoryItem