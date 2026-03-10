import React, { useState, useEffect } from "react";
import { CategoryTable } from "../components/CategoryTable";
import { fetchCategories, createCategory } from "../services/api";
import { Category, CategoryFormData } from "../types";
import { COLORS } from "../constants/colors";
import { Button, Modal } from "../vibes";
import { CategoryForm } from "../components/CategoryForm";

const CategoriesPage: React.FC = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const loadingStyle: React.CSSProperties = {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "48px",
    fontSize: "18px",
    color: COLORS.secondary.s08,
  };

  const buttonStyle: React.CSSProperties = {
    display: "flex",
    justifyContent: "flex-end",
    marginTop: "16px",
    paddingRight: "50px", // space from the right edge
 };

  const getCategories = async () => {
    try {
      setLoading(true);
      const data = await fetchCategories();
      setCategories(data);
      console.log("Fetched categories:", data);
    } catch (error) {
      console.error("Error fetching categories:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getCategories();
  }, []);

  const handleAddCategory = async (data: CategoryFormData) => {
    try {
      console.log("Adding category:", data);
      await createCategory(data);
      setIsModalOpen(false);
      getCategories();
    } catch (error) {
      console.error("Error creating category:", error);
      throw error;
    }
  };

  return (
    <div>
      <div style={buttonStyle}>
        <Button variant="primary" onClick={() => setIsModalOpen(true)}>
          Add Category
        </Button>
      </div>

      <div>
        {loading ? (
          <div style={loadingStyle}>Loading...</div>
        ) : (
          <div style={{ marginTop: "32px" }}>
            <CategoryTable
              categories={categories}
              onCategoryUpdated={getCategories}
            />
          </div>
        )}
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Add New Category"
      >
        <CategoryForm
          onSubmit={handleAddCategory}
          onCancel={() => setIsModalOpen(false)}
        />
      </Modal>
    </div>
  );
};

export default CategoriesPage;