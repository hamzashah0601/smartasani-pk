import React, { useState } from 'react';
import { Plus, Edit2, Trash2, Layers, AlertCircle, X } from 'lucide-react';
import { CategoryItem, ProductCategory } from '../../types';

interface AdminCategoriesProps {
  categories: CategoryItem[];
  onSaveCategory: (cat: CategoryItem) => void;
  onDeleteCategory: (id: string) => void;
}

export const AdminCategories: React.FC<AdminCategoriesProps> = ({
  categories,
  onSaveCategory,
  onDeleteCategory
}) => {
  const [editingCategory, setEditingCategory] = useState<CategoryItem | null>(null);
  const [isCreatingNew, setIsCreatingNew] = useState(false);
  const [deleteCandidateId, setDeleteCandidateId] = useState<string | null>(null);

  // Form state
  const [name, setName] = useState('');
  const [slug, setSlug] = useState<ProductCategory>('kitchen-gadgets');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState('');
  const [displayOrder, setDisplayOrder] = useState(1);
  const [isPublished, setIsPublished] = useState(true);

  const handleOpenCreate = () => {
    setIsCreatingNew(true);
    setEditingCategory(null);
    setName('');
    setSlug('kitchen-gadgets');
    setDescription('');
    setImage('/images/product_garlic_chopper_1793262566927.jpg');
    setDisplayOrder(categories.length + 1);
    setIsPublished(true);
  };

  const handleOpenEdit = (c: CategoryItem) => {
    setEditingCategory(c);
    setIsCreatingNew(false);
    setName(c.name);
    setSlug(c.slug);
    setDescription(c.description);
    setImage(c.image);
    setDisplayOrder(c.displayOrder);
    setIsPublished(c.isPublished);
  };

  const handleSaveForm = (e: React.FormEvent) => {
    e.preventDefault();
    const item: CategoryItem = {
      id: editingCategory ? editingCategory.id : `cat-${Date.now()}`,
      name,
      slug,
      description,
      image: image || '/images/product_garlic_chopper_1793262566927.jpg',
      productCount: editingCategory ? editingCategory.productCount : 0,
      displayOrder: Number(displayOrder),
      isPublished
    };
    onSaveCategory(item);
    setEditingCategory(null);
    setIsCreatingNew(false);
  };

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-gray-200/80 shadow-2xs">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-[#063D31]">
            Category Management
          </h1>
          <p className="text-xs text-gray-500 mt-0.5">
            Organize products into customer-facing storefront collections and navigation menus.
          </p>
        </div>

        <button
          onClick={handleOpenCreate}
          className="px-4 py-2 bg-[#FF4B20] hover:bg-[#e03d15] text-white font-extrabold text-xs rounded-xl flex items-center gap-1.5 shadow-xs transition-colors cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add Category</span>
        </button>
      </div>

      {/* Categories Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {categories.map((cat) => (
          <div
            key={cat.id}
            className="bg-white rounded-2xl border border-gray-200/90 p-5 shadow-2xs flex flex-col justify-between space-y-4"
          >
            <div className="flex items-start gap-4">
              <img
                src={cat.image}
                alt={cat.name}
                className="w-16 h-16 rounded-xl object-cover bg-gray-50 border p-0.5 shrink-0"
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-extrabold text-[#063D31] truncate">{cat.name}</h3>
                  <span className="text-[10px] bg-gray-100 font-bold px-1.5 py-0.5 rounded text-gray-600">
                    Order #{cat.displayOrder}
                  </span>
                </div>
                <p className="text-[11px] text-gray-500 line-clamp-2 mt-1">{cat.description}</p>
                <div className="flex items-center gap-2 mt-2">
                  <span className="text-xs font-black text-[#FF4B20]">
                    {cat.productCount} {cat.productCount === 1 ? 'Product' : 'Products'}
                  </span>
                  <span className="text-gray-300">•</span>
                  <span
                    className={`text-[10px] font-bold px-2 py-0.2 rounded ${
                      cat.isPublished ? 'bg-emerald-50 text-emerald-800' : 'bg-gray-100 text-gray-500'
                    }`}
                  >
                    {cat.isPublished ? 'Published' : 'Hidden'}
                  </span>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-gray-100 flex items-center justify-end gap-2">
              <button
                onClick={() => handleOpenEdit(cat)}
                className="px-3 py-1.5 bg-gray-50 hover:bg-gray-100 text-gray-700 font-bold text-xs rounded-lg flex items-center gap-1 cursor-pointer"
              >
                <Edit2 className="w-3.5 h-3.5" />
                <span>Edit</span>
              </button>
              <button
                onClick={() => setDeleteCandidateId(cat.id)}
                className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-gray-100 rounded-lg cursor-pointer"
                title="Delete category"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* CREATE / EDIT CATEGORY MODAL */}
      {(isCreatingNew || editingCategory) && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b pb-3">
              <h3 className="text-base font-black text-[#063D31]">
                {editingCategory ? 'Edit Category' : 'Create Category'}
              </h3>
              <button
                onClick={() => {
                  setEditingCategory(null);
                  setIsCreatingNew(false);
                }}
                className="text-gray-400 hover:text-gray-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveForm} className="space-y-3 text-xs">
              <div>
                <label className="font-bold text-gray-700 block mb-1">Category Name *</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Kitchen Gadgets"
                  className="w-full px-3 py-2 border rounded-xl focus:outline-none focus:border-[#FF4B20]"
                />
              </div>

              <div>
                <label className="font-bold text-gray-700 block mb-1">URL Slug</label>
                <input
                  type="text"
                  required
                  value={slug}
                  onChange={(e) => setSlug(e.target.value as any)}
                  placeholder="kitchen-gadgets"
                  className="w-full px-3 py-2 border rounded-xl font-mono focus:outline-none focus:border-[#FF4B20]"
                />
              </div>

              <div>
                <label className="font-bold text-gray-700 block mb-1">Thumbnail Image Path</label>
                <input
                  type="text"
                  value={image}
                  onChange={(e) => setImage(e.target.value)}
                  placeholder="/images/..."
                  className="w-full px-3 py-2 border rounded-xl focus:outline-none focus:border-[#FF4B20]"
                />
              </div>

              <div>
                <label className="font-bold text-gray-700 block mb-1">Display Order #</label>
                <input
                  type="number"
                  value={displayOrder}
                  onChange={(e) => setDisplayOrder(Number(e.target.value))}
                  className="w-full px-3 py-2 border rounded-xl focus:outline-none focus:border-[#FF4B20]"
                />
              </div>

              <div>
                <label className="font-bold text-gray-700 block mb-1">Description</label>
                <textarea
                  rows={2}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Brief description for category banner..."
                  className="w-full px-3 py-2 border rounded-xl focus:outline-none focus:border-[#FF4B20]"
                />
              </div>

              <label className="flex items-center gap-2 cursor-pointer font-bold text-gray-700 pt-1">
                <input
                  type="checkbox"
                  checked={isPublished}
                  onChange={(e) => setIsPublished(e.target.checked)}
                  className="w-4 h-4 text-[#FF4B20]"
                />
                <span>Publish in Navigation</span>
              </label>

              <div className="flex justify-end gap-2 pt-3 border-t">
                <button
                  type="button"
                  onClick={() => {
                    setEditingCategory(null);
                    setIsCreatingNew(false);
                  }}
                  className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#FF4B20] hover:bg-[#e03d15] text-white font-extrabold rounded-xl shadow-xs"
                >
                  Save Category
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* CONFIRM DELETE MODAL */}
      {deleteCandidateId && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-sm w-full p-6 text-center space-y-4 shadow-xl">
            <AlertCircle className="w-12 h-12 text-red-500 mx-auto" />
            <h3 className="text-base font-bold text-gray-900">Delete Category</h3>
            <p className="text-xs text-gray-500">
              Are you sure? Associated products will not be deleted; they will be safely unassigned.
            </p>
            <div className="flex gap-3 pt-2">
              <button
                onClick={() => setDeleteCandidateId(null)}
                className="w-1/2 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-bold rounded-xl"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  onDeleteCategory(deleteCandidateId);
                  setDeleteCandidateId(null);
                }}
                className="w-1/2 py-2 bg-red-600 hover:bg-red-700 text-white text-xs font-bold rounded-xl shadow-xs"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
