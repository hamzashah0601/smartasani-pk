import React, { useState } from 'react';
import {
  Plus,
  Search,
  Filter,
  Edit2,
  Trash2,
  Copy,
  Eye,
  Check,
  X,
  Upload,
  Download,
  AlertCircle
} from 'lucide-react';
import { Product, CategoryItem, ProductCategory } from '../../types';
import { formatPKR } from '../../utils/ecommerce';

interface AdminProductsProps {
  products: Product[];
  categories: CategoryItem[];
  onSaveProduct: (product: Product) => void;
  onDeleteProduct: (productId: string) => void;
  onDuplicateProduct: (productId: string) => void;
}

export const AdminProducts: React.FC<AdminProductsProps> = ({
  products,
  categories,
  onSaveProduct,
  onDeleteProduct,
  onDuplicateProduct
}) => {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isCreatingNew, setIsCreatingNew] = useState(false);
  const [deleteCandidateId, setDeleteCandidateId] = useState<string | null>(null);

  // Form State
  const [name, setName] = useState('');
  const [category, setCategory] = useState<ProductCategory>('kitchen-gadgets');
  const [price, setPrice] = useState(1499);
  const [compareAtPrice, setCompareAtPrice] = useState(2499);
  const [cogs, setCogs] = useState(650);
  const [sku, setSku] = useState('');
  const [stock, setStock] = useState(50);
  const [lowStockThreshold, setLowStockThreshold] = useState(10);
  const [shortDesc, setShortDesc] = useState('');
  const [desc, setDesc] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [isBestSeller, setIsBestSeller] = useState(false);
  const [isPublished, setIsPublished] = useState(true);

  const filteredProducts = products.filter((p) => {
    if (selectedCategory !== 'all' && p.category !== selectedCategory) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      return p.name.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q);
    }
    return true;
  });

  const handleOpenCreateModal = () => {
    setIsCreatingNew(true);
    setEditingProduct(null);
    setName('');
    setCategory('kitchen-gadgets');
    setPrice(1499);
    setCompareAtPrice(2499);
    setCogs(650);
    setSku(`SA-GAD-${Math.floor(100 + Math.random() * 900)}`);
    setStock(50);
    setLowStockThreshold(10);
    setShortDesc('');
    setDesc('');
    setImageUrl('/images/product_garlic_chopper_1793262566927.jpg');
    setIsBestSeller(false);
    setIsPublished(true);
  };

  const handleOpenEditModal = (p: Product) => {
    setEditingProduct(p);
    setIsCreatingNew(false);
    setName(p.name);
    setCategory(p.category);
    setPrice(p.price);
    setCompareAtPrice(p.compareAtPrice);
    setCogs(p.cogs || 0);
    setSku(p.sku);
    setStock(p.stock);
    setLowStockThreshold(p.lowStockThreshold);
    setShortDesc(p.shortDescription);
    setDesc(p.description);
    setImageUrl(p.images[0] || '');
    setIsBestSeller(Boolean(p.isBestSeller));
    setIsPublished(p.isPublished);
  };

  const handleSaveForm = (e: React.FormEvent) => {
    e.preventDefault();
    const catObj = categories.find((c) => c.slug === category);
    const categoryName = catObj?.name || 'Kitchen Gadgets';

    const slug = name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)+/g, '');

    const productData: Product = {
      id: editingProduct ? editingProduct.id : `prod-${Date.now()}`,
      name,
      slug: editingProduct ? editingProduct.slug : slug,
      category,
      categoryName,
      shortDescription: shortDesc,
      description: desc,
      price: Number(price),
      compareAtPrice: Number(compareAtPrice),
      cogs: Number(cogs),
      sku,
      images: imageUrl ? [imageUrl] : editingProduct?.images || ['/images/product_garlic_chopper_1793262566927.jpg'],
      stock: Number(stock),
      lowStockThreshold: Number(lowStockThreshold),
      variants: editingProduct?.variants || [
        { id: `v-${Date.now()}-1`, name: 'Standard', sku: `${sku}-STD`, stock: Number(stock) }
      ],
      rating: editingProduct?.rating || 4.8,
      reviewCount: editingProduct?.reviewCount || 1,
      isBestSeller,
      isPublished,
      specifications: editingProduct?.specifications || { Warranty: '7-Day Replacement' },
      features: editingProduct?.features || ['Tested quality', 'Easy to clean'],
      createdAt: editingProduct?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    onSaveProduct(productData);
    setEditingProduct(null);
    setIsCreatingNew(false);
  };

  const handleExportCSV = () => {
    const headers = ['ID', 'Name', 'Category', 'Price', 'CompareAtPrice', 'COGS', 'Stock', 'SKU'];
    const rows = products.map((p) => [
      p.id,
      `"${p.name.replace(/"/g, '""')}"`,
      p.category,
      p.price,
      p.compareAtPrice,
      p.cogs,
      p.stock,
      p.sku
    ]);
    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', 'SmartAsani_Products.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-gray-200/80 shadow-2xs">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-[#063D31]">
            Product Catalog Management
          </h1>
          <p className="text-xs text-gray-500 mt-0.5">
            Add, edit, duplicate, set COGS supplier costs, and manage stock inventory.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleExportCSV}
            className="px-3.5 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold text-xs rounded-xl flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export CSV</span>
          </button>

          <button
            onClick={handleOpenCreateModal}
            className="px-4 py-2 bg-[#FF4B20] hover:bg-[#e03d15] text-white font-extrabold text-xs rounded-xl flex items-center gap-1.5 shadow-xs transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add New Product</span>
          </button>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-white p-4 rounded-xl border border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by product name or SKU..."
            className="w-full pl-9 pr-3 py-1.5 text-xs bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:border-[#FF4B20]"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <Filter className="w-3.5 h-3.5 text-gray-400" />
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="px-3 py-1.5 text-xs bg-gray-50 border border-gray-200 rounded-lg font-bold text-gray-700 focus:outline-none focus:border-[#FF4B20] cursor-pointer"
          >
            <option value="all">All Categories ({products.length})</option>
            {categories.map((c) => (
              <option key={c.id} value={c.slug}>
                {c.name} ({products.filter((p) => p.category === c.slug).length})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Products Table */}
      <div className="bg-white rounded-2xl border border-gray-200/80 shadow-2xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead className="bg-gray-50 text-gray-500 uppercase tracking-wider text-[10px] border-b">
              <tr>
                <th className="py-3 px-4">Product Details</th>
                <th className="py-3 px-4">SKU</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4">Price / Compare</th>
                <th className="py-3 px-4">COGS (Supplier)</th>
                <th className="py-3 px-4">Gross Margin</th>
                <th className="py-3 px-4">Stock</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 font-medium">
              {filteredProducts.map((p) => {
                const margin = p.price - (p.cogs || 0);
                const marginPercent = Math.round((margin / p.price) * 100);

                return (
                  <tr key={p.id} className="hover:bg-gray-50/70 transition-colors">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={p.images[0] || '/images/product_garlic_chopper_1793262566927.jpg'}
                          alt={p.name}
                          className="w-12 h-12 object-contain rounded-lg bg-gray-50 p-1 border"
                        />
                        <div className="max-w-[220px]">
                          <h4 className="font-bold text-gray-900 line-clamp-1">{p.name}</h4>
                          <span className="text-[10px] text-gray-400">
                            ⭐ {p.rating.toFixed(1)} ({p.reviewCount} reviews)
                          </span>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-4 font-mono font-bold text-gray-700">{p.sku}</td>
                    <td className="py-3 px-4">
                      <span className="bg-gray-100 text-gray-700 text-[10px] font-bold px-2 py-0.5 rounded">
                        {p.categoryName}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <span className="font-black text-[#063D31] block">{formatPKR(p.price)}</span>
                      {p.compareAtPrice > p.price && (
                        <span className="text-[10px] text-gray-400 line-through">
                          {formatPKR(p.compareAtPrice)}
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-4 font-mono text-gray-600">{formatPKR(p.cogs || 0)}</td>
                    <td className="py-3 px-4">
                      <span className="text-emerald-700 font-bold block">+{formatPKR(margin)}</span>
                      <span className="text-[10px] text-gray-400 font-semibold">{marginPercent}% margin</span>
                    </td>
                    <td className="py-3 px-4">
                      <span
                        className={`font-black text-xs px-2 py-0.5 rounded ${
                          p.stock <= p.lowStockThreshold
                            ? 'bg-red-100 text-red-700'
                            : 'bg-emerald-100 text-[#075C43]'
                        }`}
                      >
                        {p.stock} units
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                          p.isPublished
                            ? 'bg-emerald-50 text-emerald-800'
                            : 'bg-gray-100 text-gray-500'
                        }`}
                      >
                        {p.isPublished ? 'Published' : 'Draft'}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => handleOpenEditModal(p)}
                          className="p-1.5 text-gray-600 hover:text-[#075C43] hover:bg-gray-100 rounded-lg cursor-pointer"
                          title="Edit product"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => onDuplicateProduct(p.id)}
                          className="p-1.5 text-gray-600 hover:text-blue-600 hover:bg-gray-100 rounded-lg cursor-pointer"
                          title="Duplicate product"
                        >
                          <Copy className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => setDeleteCandidateId(p.id)}
                          className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-gray-100 rounded-lg cursor-pointer"
                          title="Delete product"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* CREATE / EDIT PRODUCT MODAL */}
      {(isCreatingNew || editingProduct) && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 space-y-6 max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="flex items-center justify-between border-b pb-4">
              <h2 className="text-lg font-black text-[#063D31]">
                {editingProduct ? 'Edit Product' : 'Add New Product'}
              </h2>
              <button
                onClick={() => {
                  setEditingProduct(null);
                  setIsCreatingNew(false);
                }}
                className="text-gray-400 hover:text-gray-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveForm} className="space-y-4 text-xs">
              <div>
                <label className="font-bold text-gray-700 block mb-1">Product Title *</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Mini Rechargeable Garlic Chopper"
                  className="w-full px-3 py-2 border rounded-xl focus:outline-none focus:border-[#FF4B20]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-gray-700 block mb-1">Category *</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as any)}
                    className="w-full px-3 py-2 border rounded-xl focus:outline-none focus:border-[#FF4B20]"
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.slug}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="font-bold text-gray-700 block mb-1">SKU Code *</label>
                  <input
                    type="text"
                    required
                    value={sku}
                    onChange={(e) => setSku(e.target.value)}
                    className="w-full px-3 py-2 border rounded-xl focus:outline-none focus:border-[#FF4B20] font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="font-bold text-gray-700 block mb-1">Sale Price (PKR) *</label>
                  <input
                    type="number"
                    required
                    value={price}
                    onChange={(e) => setPrice(Number(e.target.value))}
                    className="w-full px-3 py-2 border rounded-xl focus:outline-none focus:border-[#FF4B20]"
                  />
                </div>
                <div>
                  <label className="font-bold text-gray-700 block mb-1">Compare-At Price</label>
                  <input
                    type="number"
                    value={compareAtPrice}
                    onChange={(e) => setCompareAtPrice(Number(e.target.value))}
                    className="w-full px-3 py-2 border rounded-xl focus:outline-none focus:border-[#FF4B20]"
                  />
                </div>
                <div>
                  <label className="font-bold text-gray-700 block mb-1">COGS / Supplier Cost *</label>
                  <input
                    type="number"
                    required
                    value={cogs}
                    onChange={(e) => setCogs(Number(e.target.value))}
                    className="w-full px-3 py-2 border rounded-xl focus:outline-none focus:border-[#FF4B20]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-gray-700 block mb-1">Inventory Stock Units *</label>
                  <input
                    type="number"
                    required
                    value={stock}
                    onChange={(e) => setStock(Number(e.target.value))}
                    className="w-full px-3 py-2 border rounded-xl focus:outline-none focus:border-[#FF4B20]"
                  />
                </div>
                <div>
                  <label className="font-bold text-gray-700 block mb-1">Low-Stock Alert Level</label>
                  <input
                    type="number"
                    value={lowStockThreshold}
                    onChange={(e) => setLowStockThreshold(Number(e.target.value))}
                    className="w-full px-3 py-2 border rounded-xl focus:outline-none focus:border-[#FF4B20]"
                  />
                </div>
              </div>

              <div>
                <label className="font-bold text-gray-700 block mb-1">Product Image URL / Asset Path</label>
                <input
                  type="text"
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  placeholder="/images/... or https://"
                  className="w-full px-3 py-2 border rounded-xl focus:outline-none focus:border-[#FF4B20]"
                />
              </div>

              <div>
                <label className="font-bold text-gray-700 block mb-1">Short Description (Summary)</label>
                <input
                  type="text"
                  value={shortDesc}
                  onChange={(e) => setShortDesc(e.target.value)}
                  className="w-full px-3 py-2 border rounded-xl focus:outline-none focus:border-[#FF4B20]"
                />
              </div>

              <div>
                <label className="font-bold text-gray-700 block mb-1">Full Detailed Description</label>
                <textarea
                  rows={3}
                  value={desc}
                  onChange={(e) => setDesc(e.target.value)}
                  className="w-full px-3 py-2 border rounded-xl focus:outline-none focus:border-[#FF4B20]"
                />
              </div>

              <div className="flex gap-4 pt-2">
                <label className="flex items-center gap-2 cursor-pointer font-bold text-gray-700">
                  <input
                    type="checkbox"
                    checked={isBestSeller}
                    onChange={(e) => setIsBestSeller(e.target.checked)}
                    className="w-4 h-4 text-[#FF4B20]"
                  />
                  <span>Mark as Best Seller</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer font-bold text-gray-700">
                  <input
                    type="checkbox"
                    checked={isPublished}
                    onChange={(e) => setIsPublished(e.target.checked)}
                    className="w-4 h-4 text-[#FF4B20]"
                  />
                  <span>Publish on Storefront</span>
                </label>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t">
                <button
                  type="button"
                  onClick={() => {
                    setEditingProduct(null);
                    setIsCreatingNew(false);
                  }}
                  className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-[#FF4B20] hover:bg-[#e03d15] text-white font-extrabold rounded-xl shadow-xs"
                >
                  Save Product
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
            <h3 className="text-base font-bold text-gray-900">Confirm Deletion</h3>
            <p className="text-xs text-gray-500">
              Are you sure you want to delete this product? Historical order snapshots will remain preserved.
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
                  onDeleteProduct(deleteCandidateId);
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
