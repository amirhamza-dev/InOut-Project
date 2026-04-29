import { useState } from 'react';
import Input from './UI/Input';
import Button from './UI/Button';
import { useAccounts } from './AccountContext';
 // আপনার পাথ ঠিক করে নিন

export default function CreateAccount({ onClose }) {
  const { addAccount } = useAccounts();
  const [inputData, setInputData] = useState('');
  
  const [categories, setCategories] = useState(['SAVINGS', 'DAILY EXPENSE']);
  const [selectedCategory, setSelectedCategory] = useState('SAVINGS');
  
  const [showAddCategory, setShowAddCategory] = useState(false);
  const [newCategoryInput, setNewCategoryInput] = useState('');

  const handleAction = () => {
    if (inputData.trim() === "") return;

    addAccount({
      id: Date.now(),
      userName: inputData,
      category: selectedCategory
    });

    setInputData('');
    onClose(); 
  };

  const handleAddNewCategory = () => {
    if (newCategoryInput.trim() !== "") {
      const formatted = newCategoryInput.toUpperCase();
      if (!categories.includes(formatted)) {
        setCategories([...categories, formatted]);
        setSelectedCategory(formatted);
      }
      setNewCategoryInput('');
      setShowAddCategory(false);
    }
  };

  return (
    <div className="bg-white p-10 rounded-2xl shadow-2xl border border-gray-100 w-full">
      <div className="mb-8 text-left">
        <h2 className="text-3xl font-bold text-gray-700">Create Account</h2>
        <p className="text-[10px] font-bold text-gray-400 tracking-widest mt-1 uppercase">NEW LEDGER ENTRY</p>
      </div>

      <div className="space-y-6">
        <Input 
          onChange={(e) => setInputData(e.target.value)} 
          value={inputData} 
          label="ACCOUNT NAME" 
          placeholder="e.g. Office Petty Cash" 
        />
        
        <div>
          <div className='flex justify-between items-center mb-2'>
            <label className='text-xs text-gray-400 font-bold uppercase'>Category</label>
            <button 
              onClick={() => setShowAddCategory(!showAddCategory)}
              className='text-[10px] text-black-500 font-bold hover:underline'
            >
              {showAddCategory ? "- CANCEL" : "+ ADD NEW"}
            </button>
          </div>

          {showAddCategory && (
            <div className='flex gap-2 mb-4'>
              <input 
                type="text"
                value={newCategoryInput}
                onChange={(e) => setNewCategoryInput(e.target.value)}
                placeholder="New Category..."
                className='flex-1 p-2 text-xs border border-gray-200 rounded-md outline-none focus:border-black'
              />
              <button 
                onClick={handleAddNewCategory}
                className='bg-black text-white text-[10px] px-3 py-2 rounded-md font-bold'
              >
                ADD
              </button>
            </div>
          )}

          <div className='w-full flex gap-3 mb-3'>
            {categories.map((cat) => (
              <Button 
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                variant={selectedCategory === cat ? 'primary' : 'outline'}
                className="flex-1 !py-2 !text-[10px]"
              >
                {cat}
              </Button>
            ))}
          </div>
        </div>

        <Button onClick={handleAction} className="mt-4 w-full">
          CREATE ACCOUNT
        </Button>
      </div>
    </div>
  );
}