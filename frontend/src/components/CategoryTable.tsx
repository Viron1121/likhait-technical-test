/**
 * Category table component
 */

import { useState } from "react";
import { COLORS } from "../constants/colors";
import { Button, Modal } from "../vibes";
import { deleteCategory } from "../services/api";

import {
  tableStyle,
  theadStyle,
  thStyle,
  tdStyle,
  emptyStyle,
  actionButtonsStyle,
} from "../styles/tableStyles";

interface Category {
  id: number;
  name: string;
}

interface CategoryTableProps {
  categories: Category[];
  onCategoryUpdated: () => void;
}

export function CategoryTable({
  categories,
  onCategoryUpdated,
}: CategoryTableProps) {
  const [deletingCategory, setDeletingCategory] = useState<Category | null>(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

    console.log("Rendering CategoryTable with categories:", categories);

  const handleDelete = (category: Category) => {
    setDeletingCategory(category);
    setIsDeleteModalOpen(true);
  };

  const confirmDelete = async () => {
    if (!deletingCategory) return;

    try {
      await deleteCategory(deletingCategory.id);

      setDeletingCategory(null);
      setIsDeleteModalOpen(false);
      onCategoryUpdated();
    } catch (error) {
      console.error("Failed to delete category:", error);
      alert("Failed to delete category");
    }
  };

  if (categories.length === 0) {
    return (
      <div style={tableStyle}>
        <div style={emptyStyle}>
          No categories found. Add your first category to get started!
        </div>
      </div>
    );
  }

  return (
    <>
      <table style={tableStyle}>
        <thead style={theadStyle}>
          <tr>
            <th style={thStyle}>Category Name</th>
            <th style={{ ...thStyle, textAlign: "center" }}>Actions</th>
          </tr>
        </thead>

        <tbody>
          {categories.map((category) => (
            <tr key={category.id}>
              <td style={tdStyle}>{category.name}</td>

              <td style={{ ...tdStyle, textAlign: "center", }}>
                <div style={actionButtonsStyle}>
                  <Button
                    variant="danger"
                    size="small"
                    onClick={() => handleDelete(category)}
                  >
                    Delete
                  </Button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <Modal
        isOpen={isDeleteModalOpen}
        onClose={() => {
          setIsDeleteModalOpen(false);
          setDeletingCategory(null);
        }}
        title="Delete Category"
      >
        <div style={{ padding: "1rem 0" }}>
          <p style={{ marginBottom: "1.5rem", color: COLORS.text.primary }}>
            Are you sure you want to delete this category?
          </p>

          {deletingCategory && (
            <p style={{ marginBottom: "1.5rem", color: COLORS.text.secondary }}>
              <strong>{deletingCategory.name}</strong>
            </p>
          )}

          <div
            style={{
              display: "flex",
              gap: "0.5rem",
              justifyContent: "flex-end",
            }}
          >
            <Button
              variant="secondary"
              onClick={() => {
                setDeletingCategory(null);
                setIsDeleteModalOpen(false);
              }}
            >
              Cancel
            </Button>
            
            <Button variant="danger" onClick={confirmDelete}>
              Delete
            </Button>
          </div>
        </div>
      </Modal>
    </>
  );
}