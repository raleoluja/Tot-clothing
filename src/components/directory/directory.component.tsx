import type { Category } from "../../types/category";
import CategoryItem from "../category-item/categoryItem.component";
import styles from "./directory.styles.module.scss";

const Directory = ({ categories }: { categories: Category[] }) => {
  return (
    <div className={styles.categoriesContainer}>
      {categories.map((category) => (
        <CategoryItem key={category.id} category={category} />
      ))}
    </div>
  );
};

export default Directory;
