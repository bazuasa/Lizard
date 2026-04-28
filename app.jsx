const { useState, useEffect, useMemo } = React;

// --- Database ---
const gamesDatabase = [
    {
        id: 'forza',
        title: 'FORZA HORIZON 4',
        cover: '../../../brain/4315d731-9b5f-4282-8d81-31cd5e20536a/banner_img_1777416979876.png',
        banner: '../../../brain/4315d731-9b5f-4282-8d81-31cd5e20536a/banner_img_1777416979876.png',
        price: 'R$ 249,00',
        category: 'Corrida',
        status: 'DESTAQUE'
    },
    {
        id: 'crimson',
        title: 'CRIMSON DESERT',
        cover: '../../../brain/4315d731-9b5f-4282-8d81-31cd5e20536a/cover_1_img_1777416994634.png',
        banner: '../../../brain/4315d731-9b5f-4282-8d81-31cd5e20536a/cover_1_img_1777416994634.png',
        price: 'R$ 349,99',
        category: 'RPG',
        status: 'LANÇAMENTO'
    },
    {
        id: 'dbd',
        title: 'DEAD BY DAYLIGHT',
        cover: '../../../brain/4315d731-9b5f-4282-8d81-31cd5e20536a/cover_2_img_1777417017374.png',
        banner: '../../../brain/4315d731-9b5f-4282-8d81-31cd5e20536a/cover_2_img_1777417017374.png',
        price: 'R$ 69,99',
        category: 'Terror',
        status: 'EM PROMOÇÃO'
    },
    {
        id: 'arc',
        title: 'ARC RAIDERS',
        cover: '../../../brain/4315d731-9b5f-4282-8d81-31cd5e20536a/cover_3_img_1777417055560.png',
        banner: '../../../brain/4315d731-9b5f-4282-8d81-31cd5e20536a/cover_3_img_1777417055560.png',
        price: 'R$ 171,80',
        category: 'Tiro',
        status: 'ACESSO ANTECIPADO'
    },
    {
        id: 'gta',
        title: 'GRAND THEFT AUTO V',
        cover: '../../../brain/4315d731-9b5f-4282-8d81-31cd5e20536a/cover_4_img_1777417074139.png',
        banner: '../../../brain/4315d731-9b5f-4282-8d81-31cd5e20536a/cover_4_img_1777417074139.png',
        price: 'R$ 149,90',
        category: 'Ação',
        status: 'ATUALIZADO'
    },
    {
        id: 're',
        title: 'RESIDENT EVIL REQUIEM',
        cover: '../../../brain/4315d731-9b5f-4282-8d81-31cd5e20536a/cover_2_img_1777417017374.png',
        banner: '../../../brain/4315d731-9b5f-4282-8d81-31cd5e20536a/cover_2_img_1777417017374.png',
        price: 'R$ 339,90',
        category: 'Sobrevivência',
        status: 'PRÉ-VENDA'
    }
];

// --- Components ---

const Header = ({ searchQuery, setSearchQuery }) => (
    <header className="flex justify-between items-center px-6 py-4 border-b border-white/5">
        <div className="flex items-center gap-3 font-display text-2xl font-bold">
            <i className="fa-solid fa-dragon neon-text"></i>
            <span className="neon-text border-b-2 border-neon pb-1">INÍCIO</span>
        </div>
        <nav className="flex gap-8 font-display font-bold text-sm tracking-wider">
            <a href="#" className="text-white hover:text-neon transition-colors">COMUNIDADE</a>
            <a href="#" className="text-white hover:text-neon transition-colors">SOBRE</a>
            <a href="#" className="text-white hover:text-neon transition-colors">SUPORTE</a>
        </nav>
        <div className="flex items-center gap-6">
            <div className="flex items-center gap-3 bg-white/5 px-4 py-2 rounded-full border border-neon/30 focus-within:border-neon transition-colors">
                <input 
                    type="text" 
                    placeholder="PESQUISAR" 
                    className="bg-transparent text-neon font-display font-bold text-sm outline-none placeholder:text-neon/50 w-32 focus:w-48 transition-all"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                />
                <i className="fa-solid fa-magnifying-glass text-neon"></i>
            </div>
            <div className="flex items-center gap-3 font-display font-bold">
                <span>PERFIL</span>
                <img src="../../../brain/4315d731-9b5f-4282-8d81-31cd5e20536a/avatar_img_1777416827585.png" alt="Avatar" className="w-11 h-11 rounded-full border-2 border-neon neon-glow object-cover" />
            </div>
        </div>
    </header>
);

const Sidebar = ({ library, onSelectGame, selectedGame }) => {
    // Pegar detalhes dos jogos da biblioteca
    const libraryGames = library.map(id => gamesDatabase.find(g => g.id === id)).filter(Boolean);

    return (
        <aside className="glass-panel p-5 flex flex-col gap-6 overflow-y-auto h-full rounded-xl">
            <div>
                <h2 className="neon-text font-display text-xl tracking-wider mb-4">BIBLIOTECA</h2>
                <ul className="flex flex-col gap-4 text-sm text-gray-400">
                    <li className="flex items-center gap-4 cursor-pointer hover:text-white transition-colors">
                        <i className="fa-solid fa-border-all w-5 text-center"></i> Catálogo
                    </li>
                    <li className="flex items-center gap-4 cursor-pointer text-neon">
                        <i className="fa-solid fa-book w-5 text-center"></i> Meus Jogos ({libraryGames.length})
                    </li>
                    <li className="flex items-center gap-4 cursor-pointer hover:text-white transition-colors">
                        <i className="fa-solid fa-download w-5 text-center"></i> Downloads
                    </li>
                </ul>
            </div>

            <div className="mt-4">
                <div className="text-xs font-bold text-gray-500 mb-3 tracking-widest uppercase">Instalados</div>
                <ul className="flex flex-col gap-3 text-sm text-gray-300">
                    {libraryGames.length === 0 ? (
                        <li className="text-gray-600 italic">Sua biblioteca está vazia.</li>
                    ) : (
                        libraryGames.map(game => (
                            <li 
                                key={game.id} 
                                onClick={() => onSelectGame(game)}
                                className={`flex items-center gap-3 cursor-pointer transition-colors truncate p-2 rounded-lg ${selectedGame?.id === game.id ? 'bg-white/10 text-neon' : 'hover:bg-white/5 hover:text-white'}`}
                            >
                                <div className="w-6 h-6 rounded flex-shrink-0 bg-cover bg-center" style={{backgroundImage: `url(${game.cover})`}}></div>
                                <span className="truncate">{game.title}</span>
                            </li>
                        ))
                    )}
                </ul>
            </div>
        </aside>
    );
};

const Wishlist = ({ games, onSelectGame, selectedGame }) => (
    <aside className="flex flex-col px-2 h-full">
        <h3 className="font-display text-lg tracking-wider mb-4 mt-2">LISTA DE DESEJOS</h3>
        <div className="flex flex-col gap-3 flex-grow overflow-y-auto pr-2 pb-4">
            {games.length === 0 ? (
                <div className="text-gray-500 text-sm">Nenhum jogo encontrado.</div>
            ) : (
                games.map(game => (
                    <div 
                        key={game.id}
                        onClick={() => onSelectGame(game)}
                        className={`flex items-center gap-4 bg-white/5 rounded-lg p-2 cursor-pointer transition-all duration-300 border border-transparent hover:scale-[1.03] hover:border-neon hover:bg-white/10 hover:shadow-[0_0_15px_rgba(57,255,20,0.3)] ${selectedGame?.id === game.id ? 'border-neon bg-white/10 shadow-[0_0_15px_rgba(57,255,20,0.2)]' : ''}`}
                    >
                        <img src={game.cover} alt={game.title} className="w-16 h-20 rounded-md object-cover" />
                        <div>
                            <h4 className="text-sm font-semibold mb-1">{game.title}</h4>
                            <p className="text-xs text-gray-400">{game.price}</p>
                        </div>
                    </div>
                ))
            )}
        </div>
        <button className="bg-neon text-black font-display font-bold text-lg p-4 rounded-xl mt-auto mb-2 transition-all hover:bg-[#4aff29] hover:-translate-y-1 hover:shadow-[0_0_20px_rgba(57,255,20,0.5)]">
            CONQUISTAS
        </button>
    </aside>
);

const MainBanner = ({ game, isOwned, onPurchase, isInstalling }) => {
    if (!game) return <div className="flex items-center justify-center h-full border-2 border-dashed border-white/10 rounded-xl"><p className="text-gray-500">Selecione um jogo</p></div>;

    return (
        <div className="relative w-full h-full rounded-xl overflow-hidden border-2 border-neon neon-glow group transition-all">
            <img 
                src={game.banner} 
                alt={game.title} 
                className="w-full h-full object-cover transition-opacity duration-300"
                style={{ objectPosition: 'center 20%' }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent flex flex-col justify-end p-10">
                <div className="flex justify-between items-end">
                    <div>
                        <h2 className="neon-text font-display text-sm mb-2">{game.status}</h2>
                        <h1 className="font-display text-4xl font-bold tracking-widest text-shadow-xl">{game.title}</h1>
                    </div>
                    
                    <button 
                        onClick={onPurchase}
                        disabled={isInstalling}
                        className={`font-display text-2xl font-bold bg-transparent border-none cursor-pointer transition-all ${
                            isInstalling ? 'text-gray-500' : 'text-white hover:text-neon hover:scale-105 hover:drop-shadow-[0_0_10px_rgba(57,255,20,0.8)]'
                        }`}
                        style={{textShadow: isInstalling ? 'none' : '0 0 10px rgba(255,255,20,0.5)'}}
                    >
                        {isInstalling ? 'INSTALANDO...' : (isOwned ? 'JOGAR' : 'COMPRAR')}
                    </button>
                </div>
            </div>
        </div>
    );
};

const SuccessModal = ({ show, onClose, gameTitle }) => {
    if (!show) return null;
    
    return (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center">
            <div className="bg-panel border border-neon/50 p-8 rounded-2xl shadow-[0_0_30px_rgba(57,255,20,0.2)] max-w-md w-full text-center">
                <i className="fa-solid fa-circle-check text-5xl neon-text mb-4"></i>
                <h2 className="font-display text-2xl font-bold text-white mb-2">Compra Concluída!</h2>
                <p className="text-gray-300 mb-6">O jogo <span className="font-bold text-neon">{gameTitle}</span> foi adicionado à sua biblioteca com sucesso.</p>
                <button 
                    onClick={onClose}
                    className="bg-neon text-black font-display font-bold py-3 px-8 rounded-lg hover:bg-[#4aff29] transition-colors w-full"
                >
                    COMEÇAR INSTALAÇÃO
                </button>
            </div>
        </div>
    );
};

const ProgressBar = ({ progress, isActive, gameTitle }) => {
    return (
        <div className="bg-white rounded-md overflow-hidden h-10 relative flex items-center justify-center shadow-lg">
            <div className="absolute inset-0 bg-gray-200"></div>
            
            {/* Progress Fill */}
            <div 
                className="absolute left-0 top-0 bottom-0 bg-gradient-to-r from-green-700 to-neon transition-all duration-300 ease-out progress-bar-stripes"
                style={{ width: `${progress}%` }}
            ></div>
            
            {/* Text */}
            <div className="relative z-10 font-display font-bold text-black tracking-widest text-sm flex gap-2">
                {isActive ? (
                    <>
                        <span>BAIXANDO {gameTitle}:</span>
                        <span className="w-12 text-left">{Math.floor(progress)}%</span>
                    </>
                ) : (
                    <span>SISTEMA PRONTO</span>
                )}
            </div>
        </div>
    );
};

// --- Main App ---
const App = () => {
    const [library, setLibrary] = useState(() => {
        const saved = localStorage.getItem('gameLauncherLibrary');
        return saved ? JSON.parse(saved) : ['forza']; // Forza already owned as default
    });
    const [selectedGame, setSelectedGame] = useState(gamesDatabase[0]);
    const [searchQuery, setSearchQuery] = useState('');
    
    const [showModal, setShowModal] = useState(false);
    const [installingGame, setInstallingGame] = useState(null);
    const [progress, setProgress] = useState(0);

    // Persist library
    useEffect(() => {
        localStorage.setItem('gameLauncherLibrary', JSON.stringify(library));
    }, [library]);

    const filteredGames = useMemo(() => {
        return gamesDatabase.filter(game => 
            game.title.toLowerCase().includes(searchQuery.toLowerCase())
        );
    }, [searchQuery]);

    const handlePurchase = () => {
        if (library.includes(selectedGame.id)) {
            // Already owned -> Play (could add a play animation later)
            alert(`Iniciando ${selectedGame.title}...`);
            return;
        }
        
        // Buy
        setShowModal(true);
    };

    const handleStartInstall = () => {
        setShowModal(false);
        setLibrary([...library, selectedGame.id]);
        setInstallingGame(selectedGame);
        setProgress(0);
        
        // Simulate realistic download
        let currentProgress = 0;
        const interval = setInterval(() => {
            // Random increment between 1 and 5
            const increment = Math.random() * 4 + 1;
            currentProgress += increment;
            
            if (currentProgress >= 100) {
                currentProgress = 100;
                clearInterval(interval);
                setTimeout(() => setInstallingGame(null), 1000); // Hide after 1s
            }
            
            setProgress(currentProgress);
        }, 200);
    };

    return (
        <div className="h-full flex flex-col p-4 gap-4" style={{background: 'radial-gradient(circle at 50% 0%, #1a1a24 0%, #050505 70%)'}}>
            <Header searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
            
            <main className="flex-grow flex gap-5 min-h-0">
                <div className="w-[280px] flex-shrink-0">
                    <Sidebar 
                        library={library} 
                        onSelectGame={setSelectedGame} 
                        selectedGame={selectedGame}
                    />
                </div>
                
                <div className="flex-grow">
                    <MainBanner 
                        game={selectedGame} 
                        isOwned={library.includes(selectedGame?.id)}
                        onPurchase={handlePurchase}
                        isInstalling={installingGame?.id === selectedGame?.id}
                    />
                </div>
                
                <div className="w-[320px] flex-shrink-0 glass-panel rounded-xl py-2 px-1">
                    <Wishlist 
                        games={filteredGames} 
                        onSelectGame={setSelectedGame}
                        selectedGame={selectedGame}
                    />
                </div>
            </main>
            
            <footer className="h-[50px] flex-shrink-0 mt-1">
                <ProgressBar 
                    progress={progress} 
                    isActive={!!installingGame} 
                    gameTitle={installingGame?.title}
                />
            </footer>

            <SuccessModal 
                show={showModal} 
                onClose={handleStartInstall} 
                gameTitle={selectedGame?.title}
            />
        </div>
    );
};

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
