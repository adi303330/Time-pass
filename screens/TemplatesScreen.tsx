import React, { useState, useMemo } from 'react';
import { useAppContext } from '../hooks/useAppContext';
import { Layout } from '../components/Layout';
import { Screen, Template } from '../types';
import { TEMPLATE_CATEGORIES } from '../constants';
import { Modal } from '../components/Modal';

const AccordionItem: React.FC<{
  category: typeof TEMPLATE_CATEGORIES[0];
  onOpen: (id: string) => void;
  onViewTemplate: (template: Template) => void;
}> = ({ category, onOpen, onViewTemplate }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const toggleOpen = () => {
    if (!isOpen) {
      onOpen(category.categoryId);
    }
    setIsOpen(!isOpen);
  };

  return (
    <div>
      <button
        onClick={toggleOpen}
        className="w-full bg-white dark:bg-gray-800 p-4 rounded-xl shadow-subtle flex justify-between items-center text-left mb-2"
      >
        <span className="font-bold text-[#2D3436] dark:text-gray-100">{category.title}</span>
        <span className={`transform transition-transform dark:text-gray-400 ${isOpen ? 'rotate-180' : ''}`}>▼</span>
      </button>
      {isOpen && (
        <div className="pl-4 pr-2 pb-2">
          <div className="space-y-2">
            {category.templates.map(template => (
              <div key={template.id} className="bg-gray-50 dark:bg-gray-800/50 p-3 rounded-lg border-l-4 border-[#8B7EFF]">
                <p className="text-sm font-semibold text-[#2D3436] dark:text-gray-200 mb-1">{template.title}</p>
                <p className="text-sm text-[#636E72] dark:text-gray-400 mb-3 italic">"{template.preview}"</p>
                <div className="flex justify-end gap-2">
                    <button 
                        onClick={() => onViewTemplate(template)}
                        className="bg-transparent text-[#8B7EFF] border border-[#8B7EFF] text-xs font-bold py-1 px-3 rounded-lg"
                    >
                        View Full
                    </button>
                    <button 
                        onClick={() => handleCopy(template.fullText, template.id)} 
                        className="bg-[#8B7EFF] text-white text-xs font-bold py-1 px-3 rounded-lg"
                    >
                        {copiedId === template.id ? 'Copied!' : 'Copy'}
                    </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};


export const TemplatesScreen: React.FC = () => {
    const { navigateTo, goBack, trackCategoryView, categoriesViewed } = useAppContext();
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedTemplate, setSelectedTemplate] = useState<Template | null>(null);
    const [showAd, setShowAd] = useState(false);


    const filteredCategories = useMemo(() => TEMPLATE_CATEGORIES.map(category => ({
        ...category,
        templates: category.templates.filter(
            template => 
                template.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                template.preview.toLowerCase().includes(searchQuery.toLowerCase()) ||
                template.fullText.toLowerCase().includes(searchQuery.toLowerCase())
        )
    })).filter(category => category.templates.length > 0), [searchQuery]);
    
    const handleCategoryOpen = (categoryId: string) => {
        const beforeSize = categoriesViewed.size;
        trackCategoryView(categoryId);
        const afterSize = categoriesViewed.has(categoryId) ? beforeSize : beforeSize + 1;
        
        if (beforeSize === 2 && afterSize === 3) {
            setShowAd(true);
            setTimeout(() => setShowAd(false), 4000);
        }
    };

    return (
        <Layout>
            <Modal isOpen={!!selectedTemplate} onClose={() => setSelectedTemplate(null)} title={selectedTemplate?.title || 'Template'}>
                <div className="max-h-[60vh] overflow-y-auto">
                    <p className="text-base text-gray-700 dark:text-gray-300 whitespace-pre-wrap">{selectedTemplate?.fullText}</p>
                </div>
                <button
                    onClick={() => {
                        if (selectedTemplate) {
                            navigator.clipboard.writeText(selectedTemplate.fullText);
                            setSelectedTemplate(null);
                        }
                    }}
                    className="w-full mt-4 bg-[#8B7EFF] text-white py-2 px-4 rounded-lg font-semibold"
                >
                    Copy Text
                </button>
            </Modal>
             <Modal isOpen={showAd} onClose={() => setShowAd(false)} title="Advertisement">
                <div className="text-center p-4">
                    <p className="text-gray-600 dark:text-gray-300 mb-4">Thanks for exploring our templates!</p>
                    <div className="bg-gray-200 dark:bg-gray-700 h-40 flex items-center justify-center rounded-lg">
                        <p className="text-gray-500 dark:text-gray-400">Interstitial Ad</p>
                    </div>
                    <p className="text-xs text-gray-400 mt-2">This will close automatically.</p>
                </div>
            </Modal>

            <div className="p-4">
                <div className="flex items-center mb-4">
                    <button onClick={goBack} className="text-2xl mr-4">‹</button>
                    <h1 className="text-2xl font-bold dark:text-gray-100">Message Templates</h1>
                </div>
                
                 <div className="relative my-4">
                    <input 
                        type="text"
                        placeholder="Search templates..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full bg-white dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-600 rounded-xl py-3 px-4 pl-10 text-base dark:text-gray-100 dark:placeholder-gray-500 focus:border-[#8B7EFF] focus:ring-0"
                    />
                    <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500">
                        🔍
                    </div>
                </div>
                
                <div className="space-y-3">
                    {filteredCategories.length > 0 ? filteredCategories.map(category => (
                        <AccordionItem 
                            key={category.categoryId} 
                            category={category} 
                            onOpen={handleCategoryOpen}
                            onViewTemplate={setSelectedTemplate}
                        />
                    )) : (
                        <p className="text-center text-gray-500 dark:text-gray-400 mt-8">No templates found for "{searchQuery}"</p>
                    )}
                </div>

                <button onClick={() => navigateTo(Screen.Analyzer)} className="w-full h-12 bg-transparent text-[#8B7EFF] border-2 border-[#8B7EFF] font-semibold rounded-xl mt-8">
                    Back to Analyzer
                </button>
            </div>
        </Layout>
    );
};