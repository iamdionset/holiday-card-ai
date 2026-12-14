import React, { useState, useRef, useCallback } from 'react';
import { Upload, Image, Type, Palette, Globe, Ruler, Download, ChevronRight, ChevronLeft, Sparkles, Printer, X, Check } from 'lucide-react';

// Types
interface CardSettings {
  photo: string | null;
  cardStyle: string;
  headerText: string;
  subHeaderText: string;
  border: string;
  religion: string;
  cardSize: string;
  fontFamily: string;
}

// Constants
const CARD_STYLES = [
  { id: 'classic-christmas', name: 'Classic Christmas', emoji: '🎄', bg: 'linear-gradient(160deg, #0d3b1e 0%, #1a5c2e 40%, #7a1a1a 100%)', desc: 'Traditional holiday warmth' },
  { id: 'winter-wonderland', name: 'Winter Wonderland', emoji: '❄️', bg: 'linear-gradient(160deg, #dceefb 0%, #a8cde8 40%, #6ba3d0 100%)', desc: 'Icy blue elegance' },
  { id: 'golden-elegance', name: 'Golden Elegance', emoji: '✨', bg: 'linear-gradient(160deg, #1a1a2e 0%, #16213e 50%, #b8941f 100%)', desc: 'Luxurious gold accents' },
  { id: 'cozy-fireplace', name: 'Cozy Fireplace', emoji: '🔥', bg: 'linear-gradient(160deg, #5c3317 0%, #8B5A2B 50%, #CD853F 100%)', desc: 'Warm rustic charm' },
  { id: 'nordic-minimal', name: 'Nordic Minimal', emoji: '🌲', bg: 'linear-gradient(160deg, #f8f8f8 0%, #e0e0e0 50%, #2c3e50 100%)', desc: 'Clean Scandinavian style' },
  { id: 'festive-red', name: 'Festive Red', emoji: '🎁', bg: 'linear-gradient(160deg, #6b0000 0%, #c41e3a 50%, #e85d4a 100%)', desc: 'Bold holiday spirit' },
  { id: 'hanukkah-blue', name: 'Hanukkah Blue', emoji: '🕎', bg: 'linear-gradient(160deg, #0d1b4a 0%, #1b3a7a 50%, #c0c0c0 100%)', desc: 'Festival of lights' },
  { id: 'kwanzaa', name: 'Kwanzaa', emoji: '🕯️', bg: 'linear-gradient(160deg, #0a3d0a 0%, #1a1a1a 50%, #8b1a1a 100%)', desc: 'Heritage celebration' },
  { id: 'diwali', name: 'Diwali', emoji: '🪔', bg: 'linear-gradient(160deg, #e65100 0%, #ff8f00 50%, #ffd700 100%)', desc: 'Festival of lights' },
  { id: 'lunar-new-year', name: 'Lunar New Year', emoji: '🧧', bg: 'linear-gradient(160deg, #8b0000 0%, #cc0000 50%, #ffd700 100%)', desc: 'Prosperity & joy' },
  { id: 'modern-frost', name: 'Modern Frost', emoji: '💎', bg: 'linear-gradient(160deg, #4a3f8a 0%, #667eea 50%, #764ba2 100%)', desc: 'Contemporary chic' },
  { id: 'vintage-holiday', name: 'Vintage Holiday', emoji: '📮', bg: 'linear-gradient(160deg, #2c3e50 0%, #3a5a40 50%, #6b2020 100%)', desc: 'Retro charm' },
];

const BORDERS = [
  { id: 'cardinal', name: 'Cardinal Bird', emoji: '🐦', desc: 'Red cardinal in winter' },
  { id: 'wreath', name: 'Christmas Wreath', emoji: '🎀', desc: 'Classic green wreath' },
  { id: 'holly', name: 'Holly & Berries', emoji: '🍒', desc: 'Traditional holly leaves' },
  { id: 'snowflakes', name: 'Snowflakes', emoji: '❄️', desc: 'Delicate ice crystals' },
  { id: 'stars', name: 'Star Pattern', emoji: '⭐', desc: 'Twinkling stars' },
  { id: 'pine', name: 'Pine Branches', emoji: '🌲', desc: 'Evergreen branches' },
  { id: 'ornaments', name: 'Ornaments', emoji: '🎄', desc: 'Colorful baubles' },
  { id: 'candles', name: 'Candles', emoji: '🕯️', desc: 'Warm candlelight' },
  { id: 'floral', name: 'Floral Garland', emoji: '🌸', desc: 'Elegant flowers' },
  { id: 'none', name: 'No Border', emoji: '—', desc: 'Clean edge' },
];

const RELIGIONS = [
  { id: 'christian', name: 'Christian', emoji: '✝️', desc: 'Merry Christmas', greeting: 'May the Lord bless you this Christmas' },
  { id: 'jewish', name: 'Jewish', emoji: '✡️', desc: 'Happy Hanukkah', greeting: 'Chag Hanukkah Sameach' },
  { id: 'african', name: 'African Heritage', emoji: '🌍', desc: 'Joyful Celebration', greeting: 'Celebrating our roots together' },
  { id: 'asian', name: 'Asian Traditions', emoji: '🏮', desc: 'Prosperity & Peace', greeting: 'Wishing you prosperity and harmony' },
  { id: 'hindu', name: 'Hindu', emoji: '🕉️', desc: 'Festival of Lights', greeting: 'May light triumph over darkness' },
  { id: 'islamic', name: 'Islamic', emoji: '☪️', desc: 'Peace & Blessings', greeting: 'Peace and blessings upon you' },
  { id: 'buddhist', name: 'Buddhist', emoji: '☸️', desc: 'Peace & Harmony', greeting: 'May you find peace and joy' },
  { id: 'secular', name: 'Secular / Universal', emoji: '🌟', desc: "Season's Greetings", greeting: 'Wishing you warmth and happiness' },
  { id: 'indigenous', name: 'Indigenous', emoji: '🪶', desc: 'Winter Solstice', greeting: 'Honoring the turning of the seasons' },
  { id: 'multifaith', name: 'Multi-Faith', emoji: '🤝', desc: 'All Are Welcome', greeting: 'United in love and celebration' },
];

const CARD_SIZES = [
  { id: 'standard', name: 'Standard', dimensions: '5" × 7"', width: 500, height: 700, desc: 'Most popular — classic folded card' },
  { id: 'square', name: 'Square', dimensions: '5" × 5"', width: 550, height: 550, desc: 'Modern square format' },
  { id: 'landscape', name: 'Landscape', dimensions: '7" × 5"', width: 700, height: 500, desc: 'Wide panoramic format' },
  { id: 'tall', name: 'Tall / Slim', dimensions: '4.25" × 11"', width: 380, height: 980, desc: 'Elegant tall format' },
  { id: 'postcard', name: 'Postcard', dimensions: '4" × 6"', width: 400, height: 600, desc: 'Standard postcard size' },
  { id: 'a5', name: 'A5', dimensions: '5.8" × 8.3"', width: 480, height: 680, desc: 'International standard' },
];

const FONT_OPTIONS = [
  { id: 'inter', name: 'Modern Sans', family: "'Inter', sans-serif", preview: 'Clean & Modern' },
  { id: 'playfair', name: 'Elegant Serif', family: "'Playfair Display', serif", preview: 'Classic & Refined' },
  { id: 'great-vibes', name: 'Calligraphy', family: "'Great Vibes', cursive", preview: 'Elegant Script' },
  { id: 'dancing', name: 'Handwritten', family: "'Dancing Script', cursive", preview: 'Warm & Personal' },
];

const HEADER_SUGGESTIONS = [
  "Merry Christmas & Happy New Year",
  "Season's Greetings",
  "Wishing You Joy & Peace",
  "Happy Holidays",
  "Peace on Earth",
  "Joy to the World",
  "Wishing You Love & Light",
  "Warmest Wishes This Season",
  "Happy Hanukkah",
  "Happy Kwanzaa",
  "Happy Diwali",
  "Happy Lunar New Year",
  "Blessings & Joy",
  "May Your Days Be Merry",
  "From Our Family to Yours",
  "Celebrating Together",
];

function App() {
  const [currentStep, setCurrentStep] = useState(0);
  const [settings, setSettings] = useState<CardSettings>({
    photo: null,
    cardStyle: 'classic-christmas',
    headerText: 'Merry Christmas & Happy New Year',
    subHeaderText: 'Wishing you joy, peace, and love this holiday season',
    border: 'wreath',
    religion: 'christian',
    cardSize: 'standard',
    fontFamily: 'playfair',
  });
  const [isGenerating, setIsGenerating] = useState(false);
  const [showDownloadModal, setShowDownloadModal] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const [downloadComplete, setDownloadComplete] = useState<string[]>([]);
  const cardRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const steps = [
    { label: 'Upload Photo', icon: Upload },
    { label: 'Card Style', icon: Palette },
    { label: 'Header', icon: Type },
    { label: 'Border', icon: Sparkles },
    { label: 'Tradition', icon: Globe },
    { label: 'Size', icon: Ruler },
    { label: 'Download', icon: Download },
  ];

  const handlePhotoUpload = useCallback((file: File) => {
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setSettings(prev => ({ ...prev, photo: e.target?.result as string }));
      };
      reader.readAsDataURL(file);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0];
    if (file) handlePhotoUpload(file);
  }, [handlePhotoUpload]);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(true);
  }, []);

  const handleDragLeave = useCallback(() => {
    setDragOver(false);
  }, []);

  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handlePhotoUpload(file);
  }, [handlePhotoUpload]);

  const handleGenerate = async () => {
    setIsGenerating(true);
    await new Promise(resolve => setTimeout(resolve, 2500));
    setIsGenerating(false);
    setShowDownloadModal(true);
  };


  // v1.1: capture the card at full size for export.
  // The on-screen preview is shrunk with a CSS scale transform, and
  // html2canvas mis-measures text inside a transformed ancestor, which
  // made downloaded cards show overlapping, squished lettering.
  // Removing every transform in the cloned document fixes the export
  // without changing how the preview looks on screen.
  const captureCard = async () => {
    if (!cardRef.current) return null;
    await document.fonts.ready;
    const html2canvas = (await import('html2canvas')).default;
    return html2canvas(cardRef.current, {
      scale: 3,
      useCORS: true,
      backgroundColor: null,
      logging: false,
      onclone: (_clonedDoc: Document, clonedCard: HTMLElement) => {
        // Un-shrink the preview wrapper chain in the clone only.
        let node: HTMLElement | null = clonedCard;
        while (node) {
          node.style.transform = 'none';
          node = node.parentElement;
        }
        clonedCard.querySelectorAll('*').forEach((el) => {
          const child = el as HTMLElement;
          if (child.style) {
            child.style.letterSpacing = 'normal';
            child.style.wordSpacing = 'normal';
          }
        });
      },
    });
  };

  const downloadAsImage = async (format: 'jpeg' | 'png') => {
    if (!cardRef.current) return;
    try {
      const canvas = await captureCard();
      if (!canvas) return;
      const link = document.createElement('a');
      link.download = `holiday-card-${Date.now()}.${format}`;
      link.href = canvas.toDataURL(`image/${format}`, 0.95);
      link.click();
      setDownloadComplete(prev => [...prev, format.toUpperCase()]);
    } catch (err) {
      console.error('Error generating image:', err);
    }
  };

  const downloadAsPDF = async () => {
    if (!cardRef.current) return;
    try {
      const { jsPDF } = await import('jspdf');
      const canvas = await captureCard();
      if (!canvas) return;
      const imgData = canvas.toDataURL('image/png');
      const size = CARD_SIZES.find(s => s.id === settings.cardSize) || CARD_SIZES[0];
      const widthInches = size.width / 100;
      const heightInches = size.height / 100;
      const pdf = new jsPDF({
        orientation: widthInches > heightInches ? 'landscape' : 'portrait',
        unit: 'in',
        format: [widthInches, heightInches],
      });
      pdf.addImage(imgData, 'PNG', 0, 0, widthInches, heightInches);
      pdf.save(`holiday-card-${Date.now()}.pdf`);
      setDownloadComplete(prev => [...prev, 'PDF']);
    } catch (err) {
      console.error('Error generating PDF:', err);
    }
  };

  const getCardStyle = () => CARD_STYLES.find(s => s.id === settings.cardStyle) || CARD_STYLES[0];
  const getReligion = () => RELIGIONS.find(r => r.id === settings.religion) || RELIGIONS[0];
  const getFont = () => FONT_OPTIONS.find(f => f.id === settings.fontFamily) || FONT_OPTIONS[0];
  const getCardSize = () => CARD_SIZES.find(s => s.id === settings.cardSize) || CARD_SIZES[0];

  const renderBorderDecoration = () => {
    const border = settings.border;
    if (border === 'none') return null;

    const borderStyles: Record<string, React.CSSProperties> = {
      cardinal: { border: '6px double #8B0000', borderRadius: '12px' },
      wreath: { border: '8px solid #2d5016', borderRadius: '12px', boxShadow: 'inset 0 0 20px rgba(45,80,22,0.3)' },
      holly: { border: '4px solid #228B22', borderRadius: '12px' },
      snowflakes: { border: '3px solid rgba(255,255,255,0.5)', borderRadius: '12px', boxShadow: 'inset 0 0 30px rgba(255,255,255,0.1)' },
      stars: { border: '4px solid #FFD700', borderRadius: '12px' },
      pine: { border: '6px ridge #2d5016', borderRadius: '12px' },
      ornaments: { border: '5px double #c41e3a', borderRadius: '12px' },
      candles: { border: '4px solid #DAA520', borderRadius: '12px', boxShadow: 'inset 0 0 15px rgba(218,165,32,0.2)' },
      floral: { border: '5px solid #FFB6C1', borderRadius: '12px' },
    };

    const cornerDecorations: Record<string, { tl: string; tr: string; bl: string; br: string }> = {
      cardinal: { tl: '🐦', tr: '🐦', bl: '🍂', br: '🍂' },
      wreath: { tl: '🎀', tr: '🎀', bl: '🌿', br: '🌿' },
      holly: { tl: '🍒', tr: '🍒', bl: '🌿', br: '🌿' },
      snowflakes: { tl: '❄️', tr: '❄️', bl: '❄️', br: '❄️' },
      stars: { tl: '⭐', tr: '✨', bl: '✨', br: '⭐' },
      pine: { tl: '🌲', tr: '🌲', bl: '🌲', br: '🌲' },
      ornaments: { tl: '🔴', tr: '🟡', bl: '🟢', br: '🔵' },
      candles: { tl: '🕯️', tr: '🕯️', bl: '✨', br: '✨' },
      floral: { tl: '🌸', tr: '🌺', bl: '🌺', br: '🌸' },
    };

    const corners = cornerDecorations[border] || { tl: '✨', tr: '✨', bl: '✨', br: '✨' };
    const borderStyle = borderStyles[border] || {};

    return (
      <>
        <div className="absolute inset-0 pointer-events-none" style={borderStyle}>
          <div className="absolute top-1 left-2 text-xl opacity-80">{corners.tl}</div>
          <div className="absolute top-1 right-2 text-xl opacity-80">{corners.tr}</div>
          <div className="absolute bottom-1 left-2 text-xl opacity-80">{corners.bl}</div>
          <div className="absolute bottom-1 right-2 text-xl opacity-80">{corners.br}</div>
        </div>
        {/* Side decorations */}
        {border === 'snowflakes' && (
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            <div className="absolute top-[20%] left-1 text-xs opacity-30">❄</div>
            <div className="absolute top-[40%] left-2 text-sm opacity-20">❄</div>
            <div className="absolute top-[60%] right-1 text-xs opacity-30">❄</div>
            <div className="absolute top-[80%] right-2 text-sm opacity-20">❄</div>
            <div className="absolute top-[30%] right-3 text-xs opacity-25">❄</div>
            <div className="absolute top-[70%] left-3 text-xs opacity-25">❄</div>
          </div>
        )}
        {border === 'stars' && (
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            <div className="absolute top-[15%] left-[15%] text-xs opacity-30">✦</div>
            <div className="absolute top-[25%] right-[20%] text-xs opacity-20">✧</div>
            <div className="absolute top-[50%] left-[10%] text-xs opacity-25">✦</div>
            <div className="absolute top-[65%] right-[15%] text-xs opacity-20">✧</div>
            <div className="absolute top-[80%] left-[25%] text-xs opacity-30">✦</div>
          </div>
        )}
      </>
    );
  };

  // Step renderers
  const renderPhotoStep = () => (
    <div className="fade-in">
      <h2 className="text-2xl font-semibold text-center mb-2" style={{color: 'var(--apple-text)'}}>Upload Your Photo</h2>
      <p className="text-center mb-8" style={{color: 'var(--apple-text-secondary)'}}>Add a personal photo to make your card unique</p>
      
      <div
        className={`upload-area ${dragOver ? 'dragging' : ''}`}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onClick={() => fileInputRef.current?.click()}
      >
        {settings.photo ? (
          <div className="flex flex-col items-center">
            <img src={settings.photo} alt="Uploaded" className="w-52 h-52 object-cover rounded-2xl mb-4 shadow-lg" />
            <p className="text-sm font-medium" style={{color: 'var(--apple-blue)'}}>Click or drag to replace</p>
          </div>
        ) : (
          <div className="flex flex-col items-center py-4">
            <div className="w-20 h-20 rounded-2xl flex items-center justify-center mb-5" style={{background: 'linear-gradient(135deg, #E8F4FD, #D0E8F7)'}}>
              <Upload size={32} style={{color: 'var(--apple-blue)'}} />
            </div>
            <p className="text-xl font-medium mb-2" style={{color: 'var(--apple-text)'}}>Drop your photo here</p>
            <p className="text-sm" style={{color: 'var(--apple-text-secondary)'}}>or click to browse • JPG, PNG, HEIC up to 10MB</p>
            <div className="mt-4 flex gap-2">
              <span className="px-3 py-1 rounded-full text-xs" style={{background: 'var(--apple-light-gray)', color: 'var(--apple-text-secondary)'}}>Family Photos</span>
              <span className="px-3 py-1 rounded-full text-xs" style={{background: 'var(--apple-light-gray)', color: 'var(--apple-text-secondary)'}}>Portraits</span>
              <span className="px-3 py-1 rounded-full text-xs" style={{background: 'var(--apple-light-gray)', color: 'var(--apple-text-secondary)'}}>Pet Photos</span>
            </div>
          </div>
        )}
      </div>
      
      <input ref={fileInputRef} type="file" accept="image/*" onChange={handleFileSelect} className="hidden" />
      
      {settings.photo && (
        <div className="mt-6 text-center">
          <button 
            className="btn-apple-secondary text-sm"
            onClick={() => setSettings(prev => ({ ...prev, photo: null }))}
          >
            Remove Photo
          </button>
        </div>
      )}
    </div>
  );

  const renderStyleStep = () => (
    <div className="fade-in">
      <h2 className="text-2xl font-semibold text-center mb-2" style={{color: 'var(--apple-text)'}}>Choose Card Style</h2>
      <p className="text-center mb-8" style={{color: 'var(--apple-text-secondary)'}}>AI-curated holiday designs for every taste</p>
      
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {CARD_STYLES.map(style => (
          <div
            key={style.id}
            className={`selection-card ${settings.cardStyle === style.id ? 'active' : ''}`}
            onClick={() => setSettings(prev => ({ ...prev, cardStyle: style.id }))}
          >
            <div 
              className="w-full h-24 rounded-xl mb-3 flex items-center justify-center text-4xl relative overflow-hidden"
              style={{background: style.bg}}
            >
              <span className="relative z-10">{style.emoji}</span>
              {settings.cardStyle === style.id && (
                <div className="absolute top-2 right-2 w-6 h-6 rounded-full flex items-center justify-center" style={{background: 'var(--apple-blue)'}}>
                  <Check size={14} color="white" />
                </div>
              )}
            </div>
            <p className="font-medium text-sm" style={{color: 'var(--apple-text)'}}>{style.name}</p>
            <p className="text-xs mt-1" style={{color: 'var(--apple-text-secondary)'}}>{style.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );

  const renderHeaderStep = () => (
    <div className="fade-in">
      <h2 className="text-2xl font-semibold text-center mb-2" style={{color: 'var(--apple-text)'}}>Add Your Holiday Wish</h2>
      <p className="text-center mb-8" style={{color: 'var(--apple-text-secondary)'}}>Write a personal message or choose from suggestions</p>
      
      <div className="max-w-lg mx-auto space-y-6">
        <div>
          <label className="block text-sm font-medium mb-2" style={{color: 'var(--apple-text)'}}>Main Header / Wish</label>
          <input
            type="text"
            className="input-apple text-lg"
            value={settings.headerText}
            onChange={(e) => setSettings(prev => ({ ...prev, headerText: e.target.value }))}
            placeholder="Enter your holiday wish..."
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium mb-2" style={{color: 'var(--apple-text)'}}>Subheading / Slogan</label>
          <input
            type="text"
            className="input-apple"
            value={settings.subHeaderText}
            onChange={(e) => setSettings(prev => ({ ...prev, subHeaderText: e.target.value }))}
            placeholder="Add a subtitle or slogan..."
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-3" style={{color: 'var(--apple-text)'}}>Font Style</label>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {FONT_OPTIONS.map(font => (
              <button
                key={font.id}
                className={`p-4 rounded-2xl border-2 transition-all text-center ${settings.fontFamily === font.id ? 'border-blue-500 shadow-md' : 'border-gray-200 hover:border-gray-300'}`}
                style={{background: settings.fontFamily === font.id ? '#F0F7FF' : 'white'}}
                onClick={() => setSettings(prev => ({ ...prev, fontFamily: font.id }))}
              >
                <span style={{fontFamily: font.family}} className="text-xl block mb-1">{font.name}</span>
                <span style={{fontFamily: font.family, color: 'var(--apple-text-secondary)'}} className="text-xs">{font.preview}</span>
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-3" style={{color: 'var(--apple-text)'}}>Quick Suggestions</label>
          <div className="flex flex-wrap gap-2">
            {HEADER_SUGGESTIONS.map((suggestion, i) => (
              <button
                key={i}
                className="px-3 py-2 rounded-full text-xs font-medium transition-all hover:scale-105"
                style={{
                  background: settings.headerText === suggestion ? 'var(--apple-blue)' : 'var(--apple-light-gray)',
                  color: settings.headerText === suggestion ? 'white' : 'var(--apple-text)',
                }}
                onClick={() => setSettings(prev => ({ ...prev, headerText: suggestion }))}
              >
                {suggestion}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const renderBorderStep = () => (
    <div className="fade-in">
      <h2 className="text-2xl font-semibold text-center mb-2" style={{color: 'var(--apple-text)'}}>Select Border & Symbols</h2>
      <p className="text-center mb-8" style={{color: 'var(--apple-text-secondary)'}}>Add a unique decorative border to your card</p>
      
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 max-w-4xl mx-auto">
        {BORDERS.map(border => (
          <div
            key={border.id}
            className={`selection-card text-center ${settings.border === border.id ? 'active' : ''}`}
            onClick={() => setSettings(prev => ({ ...prev, border: border.id }))}
          >
            <div className="text-4xl mb-3">{border.emoji}</div>
            <p className="font-medium text-sm" style={{color: 'var(--apple-text)'}}>{border.name}</p>
            <p className="text-xs mt-1" style={{color: 'var(--apple-text-secondary)'}}>{border.desc}</p>
            {settings.border === border.id && (
              <div className="mt-2 w-5 h-5 rounded-full mx-auto flex items-center justify-center" style={{background: 'var(--apple-blue)'}}>
                <Check size={12} color="white" />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );

  const renderReligionStep = () => (
    <div className="fade-in">
      <h2 className="text-2xl font-semibold text-center mb-2" style={{color: 'var(--apple-text)'}}>Select Your Tradition</h2>
      <p className="text-center mb-3" style={{color: 'var(--apple-text-secondary)'}}>Choose the cultural or religious vibe for your card</p>
      <p className="text-center mb-8 text-xs" style={{color: 'var(--apple-text-secondary)'}}>This helps us personalize the greeting and symbols on your card</p>
      
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 max-w-4xl mx-auto">
        {RELIGIONS.map(religion => (
          <div
            key={religion.id}
            className={`selection-card text-center ${settings.religion === religion.id ? 'active' : ''}`}
            onClick={() => setSettings(prev => ({ ...prev, religion: religion.id }))}
          >
            <div className="text-4xl mb-3">{religion.emoji}</div>
            <p className="font-medium text-sm" style={{color: 'var(--apple-text)'}}>{religion.name}</p>
            <p className="text-xs mt-1" style={{color: 'var(--apple-text-secondary)'}}>{religion.desc}</p>
            {settings.religion === religion.id && (
              <div className="mt-2 w-5 h-5 rounded-full mx-auto flex items-center justify-center" style={{background: 'var(--apple-blue)'}}>
                <Check size={12} color="white" />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );

  const renderSizeStep = () => (
    <div className="fade-in">
      <h2 className="text-2xl font-semibold text-center mb-2" style={{color: 'var(--apple-text)'}}>Choose Card Size</h2>
      <p className="text-center mb-8" style={{color: 'var(--apple-text-secondary)'}}>Standard Hallmark card sizes for professional printing</p>
      
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-3xl mx-auto">
        {CARD_SIZES.map(size => (
          <div
            key={size.id}
            className={`selection-card text-center ${settings.cardSize === size.id ? 'active' : ''}`}
            onClick={() => setSettings(prev => ({ ...prev, cardSize: size.id }))}
          >
            <div 
              className="mx-auto mb-3 border-2 rounded-lg flex items-center justify-center"
              style={{
                width: Math.min(size.width / 7, 72),
                height: Math.min(size.height / 7, 72),
                borderColor: settings.cardSize === size.id ? 'var(--apple-blue)' : 'var(--apple-border)',
                background: settings.cardSize === size.id ? '#F0F7FF' : 'var(--apple-light-gray)',
              }}
            >
              <Ruler size={16} style={{color: settings.cardSize === size.id ? 'var(--apple-blue)' : 'var(--apple-text-secondary)'}} />
            </div>
            <p className="font-medium text-sm" style={{color: 'var(--apple-text)'}}>{size.name}</p>
            <p className="text-xs font-mono mt-1 font-semibold" style={{color: 'var(--apple-blue)'}}>{size.dimensions}</p>
            <p className="text-xs mt-1" style={{color: 'var(--apple-text-secondary)'}}>{size.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );

  const renderDownloadStep = () => (
    <div className="fade-in">
      <h2 className="text-2xl font-semibold text-center mb-2" style={{color: 'var(--apple-text)'}}>Your Card is Ready!</h2>
      <p className="text-center mb-6" style={{color: 'var(--apple-text-secondary)'}}>Download and print your beautiful holiday card</p>
      
      {/* Card Preview */}
      <div className="flex justify-center mb-8 overflow-auto">
        <div style={{transform: 'scale(0.75)', transformOrigin: 'top center'}}>
          {renderCardPreview()}
        </div>
      </div>

      {/* Download Buttons */}
      <div className="max-w-md mx-auto space-y-3 mb-8">
        <button 
          className="btn-apple w-full flex items-center justify-center gap-2" 
          onClick={() => downloadAsImage('jpeg')}
        >
          <Image size={18} />
          Download as JPEG {downloadComplete.includes('JPEG') && <Check size={14} />}
        </button>
        <button 
          className="btn-apple w-full flex items-center justify-center gap-2" 
          style={{background: '#34C759'}}
          onClick={() => downloadAsPDF()}
        >
          <Download size={18} />
          Download as PDF {downloadComplete.includes('PDF') && <Check size={14} />}
        </button>
        <button 
          className="btn-apple-secondary w-full flex items-center justify-center gap-2 border border-gray-200" 
          onClick={() => downloadAsImage('png')}
        >
          <Image size={18} />
          Download as PNG {downloadComplete.includes('PNG') && <Check size={14} />}
        </button>
      </div>

      {/* Card Info */}
      <div className="max-w-lg mx-auto p-4 rounded-2xl mb-6 text-center" style={{background: 'var(--apple-light-gray)'}}>
        <p className="text-sm" style={{color: 'var(--apple-text-secondary)'}}>
          Card Size: <strong>{getCardSize().dimensions}</strong> • Style: <strong>{getCardStyle().name}</strong> • Font: <strong>{getFont().name}</strong>
        </p>
      </div>

      {/* Printing Instructions */}
      <div className="mt-6 max-w-lg mx-auto p-6 rounded-2xl" style={{background: 'linear-gradient(135deg, #E8F4FD, #F0F7FF)'}}>
        <h3 className="font-semibold text-lg mb-4 flex items-center gap-2" style={{color: 'var(--apple-text)'}}>
          <Printer size={20} style={{color: 'var(--apple-blue)'}} />
          How to Print Your Card
        </h3>
        <div className="space-y-4 text-sm" style={{color: 'var(--apple-text)'}}>
          <div className="flex items-start gap-3">
            <div className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold" style={{background: 'var(--apple-blue)', color: 'white'}}>1</div>
            <div>
              <p className="font-medium">Download your card</p>
              <p className="text-xs mt-0.5" style={{color: 'var(--apple-text-secondary)'}}>Choose JPEG for photos or PDF for best print quality</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold" style={{background: 'var(--apple-blue)', color: 'white'}}>2</div>
            <div>
              <p className="font-medium">For Professional Printing (FedEx / Kinkos)</p>
              <p className="text-xs mt-0.5" style={{color: 'var(--apple-text-secondary)'}}>
                Email the file to <a href="mailto:print@fedex.com" style={{color: 'var(--apple-blue)'}}>print@fedex.com</a> or upload at{' '}
                <a href="https://www.fedex.com/en-us/printing-online.html" target="_blank" style={{color: 'var(--apple-blue)'}}>fedex.com/printing</a>. 
                Select cardstock paper and your chosen size ({getCardSize().dimensions}).
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold" style={{background: 'var(--apple-blue)', color: 'white'}}>3</div>
            <div>
              <p className="font-medium">For Home Printing</p>
              <p className="text-xs mt-0.5" style={{color: 'var(--apple-text-secondary)'}}>
                Use the PDF file for best results. Select "Actual Size" or "Fit to Page" in printer settings. 
                Use cardstock paper (65–80 lb / 176–216 gsm) for professional quality. Set your printer to highest quality mode.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold" style={{background: 'var(--apple-blue)', color: 'white'}}>4</div>
            <div>
              <p className="font-medium">Pro Tips</p>
              <p className="text-xs mt-0.5" style={{color: 'var(--apple-text-secondary)'}}>
                For double-sided cards: print two copies and fold, or use "Print on both sides" if your printer supports it. 
                Allow ink to dry for 5 minutes before handling.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderCardPreview = () => {
    const style = getCardStyle();
    const religion = getReligion();
    const font = getFont();
    const size = getCardSize();
    const isLight = ['winter-wonderland', 'nordic-minimal', 'diwali'].includes(settings.cardStyle);
    const textColor = isLight ? '#1D1D1F' : '#FFFFFF';
    const subtextColor = isLight ? '#6E6E73' : 'rgba(255,255,255,0.8)';
    
    return (
      <div
        ref={cardRef}
        className="card-preview relative overflow-hidden"
        style={{
          width: `${size.width}px`,
          height: `${size.height}px`,
          background: style.bg,
          fontFamily: font.family,
          borderRadius: '8px',
        }}
      >
        {/* Border decoration */}
        {renderBorderDecoration()}
        
        {/* Top religion symbol */}
        <div className="absolute top-5 left-1/2 -translate-x-1/2 text-2xl z-10 opacity-70">
          {religion.emoji}
        </div>

        {/* Main content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center p-10 z-10">
          {/* Photo */}
          {settings.photo && (
            <div className="mb-5 relative">
              <img 
                src={settings.photo} 
                alt="Card photo" 
                className="object-cover"
                style={{
                  width: Math.min(size.width * 0.45, 220),
                  height: Math.min(size.width * 0.45, 220),
                  borderRadius: '20px',
                  border: `3px solid ${isLight ? 'rgba(0,0,0,0.1)' : 'rgba(255,255,255,0.3)'}`,
                  boxShadow: '0 8px 32px rgba(0,0,0,0.2)',
                }}
              />
            </div>
          )}
          
          {/* Header */}
          <h1 
            className="text-center font-bold leading-tight mb-3"
            style={{
              color: textColor,
              fontSize: `${Math.min(size.width / 14, 38)}px`,
              textShadow: isLight ? 'none' : '0 2px 8px rgba(0,0,0,0.3)',
              fontFamily: font.family,
              maxWidth: '90%',
              margin: 0,
              lineHeight: 1.15,
              letterSpacing: 'normal',
              wordSpacing: 'normal',
            }}
          >
            {settings.headerText}
          </h1>
          
          {/* Subheader */}
          <p 
            className="text-center"
            style={{
              color: subtextColor,
              fontSize: `${Math.min(size.width / 28, 15)}px`,
              textShadow: isLight ? 'none' : '0 1px 4px rgba(0,0,0,0.2)',
              maxWidth: '80%',
              lineHeight: 1.5,
              margin: 0,
              letterSpacing: 'normal',
              wordSpacing: 'normal',
            }}
          >
            {settings.subHeaderText}
          </p>

          {/* Religion greeting */}
          <div className="mt-5 px-5 py-2.5 rounded-full" style={{background: isLight ? 'rgba(0,0,0,0.06)' : 'rgba(255,255,255,0.12)', backdropFilter: 'blur(4px)'}}>
            <p className="text-xs" style={{color: subtextColor, fontStyle: 'italic', margin: 0, letterSpacing: 'normal', wordSpacing: 'normal'}}>{religion.greeting}</p>
          </div>
        </div>

        {/* Bottom decorative element */}
        <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-3 z-10 opacity-40">
          <span className="text-sm">✦</span>
          <span className="text-sm">✦</span>
          <span className="text-sm">✦</span>
        </div>
      </div>
    );
  };

  const renderStep = () => {
    switch (currentStep) {
      case 0: return renderPhotoStep();
      case 1: return renderStyleStep();
      case 2: return renderHeaderStep();
      case 3: return renderBorderStep();
      case 4: return renderReligionStep();
      case 5: return renderSizeStep();
      case 6: return renderDownloadStep();
      default: return null;
    }
  };

  return (
    <div className="min-h-screen flex flex-col" style={{background: 'var(--apple-bg)'}}>
      {/* Header */}
      <header className="sticky top-0 z-50 backdrop-blur-2xl" style={{background: 'rgba(245,245,247,0.72)', borderBottom: '0.5px solid rgba(0,0,0,0.1)'}}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{background: 'linear-gradient(135deg, #007AFF, #5856D6)'}}>
              <Sparkles size={18} color="white" />
            </div>
            <div>
              <h1 className="text-base font-semibold tracking-tight" style={{color: 'var(--apple-text)'}}>Holiday Card AI</h1>
              <p className="text-[11px] -mt-0.5" style={{color: 'var(--apple-text-secondary)'}}>Design • Download • Print • v1.1</p>
            </div>
          </div>
          
          {/* Step indicator */}
          <div className="hidden md:flex items-center gap-1.5">
            {steps.map((_, i) => (
              <React.Fragment key={i}>
                <div className={`step-dot ${i === currentStep ? 'active' : ''} ${i < currentStep ? 'completed' : ''}`} />
                {i < steps.length - 1 && <div className="w-3 h-px" style={{background: 'var(--apple-border)'}} />}
              </React.Fragment>
            ))}
          </div>
        </div>
      </header>

      {/* Hero Banner */}
      {currentStep === 0 && (
        <div className="relative overflow-hidden rounded-3xl mx-4 sm:mx-6 mb-6 max-w-6xl self-center" style={{height: '200px', background: 'linear-gradient(135deg, #E8F4FD 0%, #D0E8F7 50%, #B8D4E3 100%)'}}>
          <img 
            src="https://image.qwenlm.ai/generated-images/cf232623-9588-4ac9-9bd7-a95e4cef6653/_result.png" 
            alt="Holiday Card" 
            className="absolute inset-0 w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6">
            <h2 className="text-3xl font-bold mb-2" style={{color: 'var(--apple-text)', textShadow: '0 1px 4px rgba(255,255,255,0.8)'}}>Create Your Perfect Holiday Card</h2>
            <p className="text-sm" style={{color: 'var(--apple-text-secondary)'}}>AI-powered design • Multiple styles • Download & Print</p>
          </div>
        </div>
      )}

      {/* Main content */}
      <main className="flex-1 max-w-6xl mx-auto px-4 sm:px-6 py-6 w-full">
        {/* Step label */}
        <div className="text-center mb-6">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium" style={{background: 'var(--apple-light-blue)', color: 'var(--apple-blue)'}}>
            Step {currentStep + 1} of {steps.length} — {steps[currentStep].label}
          </span>
        </div>

        {/* Step content */}
        <div className="mb-6">
          {renderStep()}
        </div>

        {/* Live Preview (shown on steps 1-5) */}
        {currentStep >= 1 && currentStep <= 5 && (
          <div className="mt-8 fade-in">
            <h3 className="text-center text-xs font-medium mb-4 uppercase tracking-wider" style={{color: 'var(--apple-text-secondary)'}}>
              Live Preview
            </h3>
            <div className="flex justify-center overflow-auto pb-4">
              <div style={{transform: 'scale(0.55)', transformOrigin: 'top center', marginBottom: '-45%'}}>
                {renderCardPreview()}
              </div>
            </div>
          </div>
        )}

        {/* Navigation */}
        <div className="flex items-center justify-between max-w-md mx-auto mt-8 pt-6" style={{borderTop: '0.5px solid var(--apple-border)'}}>
          <button
            className="btn-apple-secondary flex items-center gap-1"
            onClick={() => setCurrentStep(prev => Math.max(0, prev - 1))}
            disabled={currentStep === 0}
            style={{opacity: currentStep === 0 ? 0.3 : 1}}
          >
            <ChevronLeft size={16} />
            Back
          </button>
          
          {currentStep < steps.length - 1 ? (
            <button
              className="btn-apple flex items-center gap-1"
              onClick={() => {
                if (currentStep === 5) {
                  handleGenerate();
                } else {
                  setCurrentStep(prev => Math.min(steps.length - 1, prev + 1));
                }
              }}
            >
              {currentStep === 5 ? (
                <>
                  <Sparkles size={16} />
                  Generate Card
                </>
              ) : (
                <>
                  Next
                  <ChevronRight size={16} />
                </>
              )}
            </button>
          ) : (
            <button
              className="btn-apple flex items-center gap-1"
              onClick={() => {
                setCurrentStep(0);
                setDownloadComplete([]);
              }}
            >
              Create Another Card
            </button>
          )}
        </div>
      </main>

      {/* Download Modal */}
      {showDownloadModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{background: 'rgba(0,0,0,0.4)', backdropFilter: 'blur(12px)'}}>
          <div className="w-full max-w-sm rounded-3xl p-8 slide-up" style={{background: 'white', boxShadow: '0 24px 80px rgba(0,0,0,0.15)'}}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-semibold" style={{color: 'var(--apple-text)'}}>Card Generated!</h3>
              <button onClick={() => setShowDownloadModal(false)} className="p-2 rounded-full hover:bg-gray-100 transition-colors">
                <X size={18} style={{color: 'var(--apple-text-secondary)'}} />
              </button>
            </div>
            
            <div className="flex justify-center mb-5">
              <div className="w-16 h-16 rounded-full flex items-center justify-center" style={{background: '#E8F8EE'}}>
                <Check size={32} style={{color: '#34C759'}} />
              </div>
            </div>
            
            <p className="text-center mb-6 text-sm" style={{color: 'var(--apple-text-secondary)'}}>
              Your holiday card has been generated with AI. Proceed to download it in your preferred format.
            </p>
            
            <button 
              className="btn-apple w-full"
              onClick={() => {
                setShowDownloadModal(false);
                setCurrentStep(6);
              }}
            >
              Go to Download
            </button>
          </div>
        </div>
      )}

      {/* Generating overlay */}
      {isGenerating && (
        <div className="fixed inset-0 z-50 flex items-center justify-center" style={{background: 'rgba(255,255,255,0.92)', backdropFilter: 'blur(12px)'}}>
          <div className="text-center">
            <div className="w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-5" style={{background: 'linear-gradient(135deg, #007AFF, #5856D6)'}}>
              <Sparkles size={32} color="white" className="animate-pulse" />
            </div>
            <h3 className="text-xl font-semibold mb-2" style={{color: 'var(--apple-text)'}}>Generating Your Card...</h3>
            <p className="text-sm" style={{color: 'var(--apple-text-secondary)'}}>AI is composing your perfect holiday card</p>
            <div className="mt-4 w-48 h-1 rounded-full mx-auto overflow-hidden" style={{background: 'var(--apple-light-gray)'}}>
              <div className="h-full rounded-full animate-pulse" style={{background: 'var(--apple-blue)', width: '70%'}}></div>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="text-center py-6 mt-auto" style={{borderTop: '0.5px solid var(--apple-border)'}}>
        <p className="text-xs" style={{color: 'var(--apple-text-secondary)'}}>
          Holiday Card AI — Create • Download • Print • Share Joy ✨
        </p>
      </footer>
    </div>
  );
}

export default App;
