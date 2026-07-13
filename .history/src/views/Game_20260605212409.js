// Dados dos jogos - Agora com muito mais variedade!

   // Dados dos jogos - AGORA COM IMAGENS REAIS E VARIADAS!
const gamesData = [
    // PlayStation Exclusivos
    { id: 1, name: "God of War: Ragnarok", price: 299.90, category: "action", platform: ["playstation"], exclusive: true, image: "https://cdn.europosters.eu/image/1300/218003.jpg", description: "Kratos e Atreus embarcam em uma jornada épica pelos Nove Reinos em busca de respostas" },
    { id: 2, name: "Marvel's Spider-Man 2", price: 349.90, category: "action", platform: ["playstation"], exclusive: true, image: "https://cdn1.epicgames.com/offer/b2818b59c0bb420e9647983dfd254931/EGS_Octopus_InsomniacGamesNixxesSoftware_S2_1200x1600-5831c61378872a1fe233b295fbf3140f", description: "Peter Parker e Miles Morales enfrentam novos vilões em Nova York" },
    { id: 3, name: "The Last of Us Part II", price: 249.90, category: "action", platform: ["playstation", "pc"], exclusive: false, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQk-YfI3mYbY_bUKy9QSObwPes-_HYw3F2kJQ&s", description: "Remasterização do aclamado jogo de sobrevivência pós-apocalíptico" },
    { id: 4, name: "Horizon Forbidden West", price: 279.90, category: "adventure", platform: ["playstation"], exclusive: true, image: "https://image.api.playstation.com/vulcan/ap/rnd/202107/3100/ki0STHGAkIF06Q4AU8Ow4OkV.png", description: "Aloy explora novas terras perigosas em um mundo pós-apocalíptico" },
    { id: 5, name: "Gran Turismo 7", price: 269.90, category: "racing", platform: ["playstation"], exclusive: true, image: "https://image.api.playstation.com/vulcan/ap/rnd/202511/0707/c0c7682cdba5bbfc1adacb65a149e44238b24ff6e00d4c88.jpg", description: "Simulador de corrida com centenas de carros e circuitos" },
    { id: 5, name: "Ghost of Yōtei", price: 269.90, category: "action", platform: ["playstation"], exclusive: true, image: "https://m.media-amazon.com/images/M/MV5BODA2YzRkODktNTIwYi00ZDk1LThlMTAtYzE4MGEyODM4NzZlXkEyXkFqcGc@._V1_.jpg", description: "Ghost of Yōtei é um jogo de ação e aventura desenvolvido pela Sucker Punch Productions e publicado pela Sony Interactive Entertainment. É a sequência do jogo Ghost of Tsushima de 2020, embora não siga a história do primeiro jogo. Foi lançado em 2 de outubro de 2025. " },
    { id: 6, name: "Ratchet & Clank: Rift Apart", price: 289.90, category: "adventure", platform: ["playstation"], exclusive: true, image: "https://cdn1.epicgames.com/offer/046aeb7098b94ac3961dad6c5dbe68c0/EGS_RatchetClankRiftApart_InsomniacGames_S2_1200x1600-52110dae5ab01644738dac07ac1ea796", description: "Aventura interdimensional com gráficos de última geração" },
    { id: 7, name: "AstroBot", price: 289.90, category: "adventure", platform: ["playstation"], exclusive: true, image: "https://image.api.playstation.com/vulcan/ap/rnd/202406/0500/8f15268257b878597757fcc5f2c9545840867bc71fc863b1.png", description: "Aventura interdimensional com gráficos de última geração" },
    
    // Xbox Exclusivos
    { id: 7, name: "Halo Infinite", price: 249.90, category: "fps", platform: ["xbox", "pc"], exclusive: true, image: "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80", description: "O Master Chief retorna em uma aventura épica na série Halo" },
    { id: 8, name: "Forza Horizon 5", price: 229.90, category: "racing", platform: ["xbox", "pc"], exclusive: true, image: "https://images.unsplash.com/photo-1493238792000-8113da705763?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80", description: "Corridas em mundo aberto nos cenários do México" },
    { id: 9, name: "Starfield", price: 299.90, category: "rpg", platform: ["xbox", "pc"], exclusive: true, image: "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1265&q=80", description: "RPG de exploração espacial da Bethesda Game Studios" },
    { id: 10, name: "Gears 5", price: 189.90, category: "action", platform: ["xbox", "pc"], exclusive: true, image: "https://images.unsplash.com/photo-1579546929662-711aa81148cf?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80", description: "Terceira pessoa de tiro na luta pela sobrevivência humana" },
    { id: 11, name: "Sea of Thieves", price: 159.90, category: "adventure", platform: ["xbox", "pc"], exclusive: true, image: "https://images.unsplash.com/photo-1551103782-8ab07afd45c1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80", description: "Aventura pirata multijogador em mundo compartilhado" },
    { id: 12, name: "Microsoft Flight Simulator", price: 239.90, category: "simulation", platform: ["xbox", "pc"], exclusive: true, image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1174&q=80", description: "Simulador de voo com o mundo inteiro recriado em detalhes" },
    
    // Nintendo Exclusivos
    { id: 13, name: "The Legend of Zelda: Tears of the Kingdom", price: 329.90, category: "adventure", platform: ["nintendo"], exclusive: true, image: "https://images.unsplash.com/photo-1567602901358-5ba17615aaeb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80", description: "Link explora os céus de Hyrule nesta sequência de Breath of the Wild" },
    { id: 14, name: "Super Mario Odyssey", price: 279.90, category: "adventure", platform: ["nintendo"], exclusive: true, image: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1168&q=80", description: "Mario viaja por diversos reinos para resgatar a Peach" },
    { id: 15, name: "Animal Crossing: New Horizons", price: 259.90, category: "simulation", platform: ["nintendo"], exclusive: true, image: "https://images.unsplash.com/photo-1551103782-8ab07afd45c1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80", description: "Crie sua ilha paradisíaca neste jogo relaxante de simulação" },
    { id: 16, name: "Pokémon Scarlet & Violet", price: 299.90, category: "rpg", platform: ["nintendo"], exclusive: true, image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80", description: "Nova geração de Pokémon em mundo aberto na região de Paldea" },
    { id: 17, name: "Super Smash Bros. Ultimate", price: 289.90, category: "fighting", platform: ["nintendo"], exclusive: true, image: "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80", description: "Luta com todos os personagens da Nintendo e convidados" },
    { id: 18, name: "Splatoon 3", price: 269.90, category: "action", platform: ["nintendo"], exclusive: true, image: "https://images.unsplash.com/photo-1534423861386-85a16f5d13fd?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80", description: "Batalhas de tinta em terceira pessoa com os Inklings" },
    
    // PC Gaming
    { id: 19, name: "Cyberpunk 2077: Phantom Liberty", price: 199.90, category: "rpg", platform: ["pc", "playstation", "xbox"], exclusive: false, image: "https://images.unsplash.com/photo-1653402280704-4b8a65f4d2c5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80", description: "RPG de mundo aberto em Night City com expansão nova" },
    { id: 20, name: "Baldur's Gate 3", price: 219.90, category: "rpg", platform: ["pc"], exclusive: false, image: "https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80", description: "RPG de Dungeons & Dragons com narrativa profunda" },
    { id: 21, name: "Counter-Strike 2", price: 0, category: "fps", platform: ["pc"], exclusive: false, image: "https://images.unsplash.com/photo-1618331833071-1c0c6ee3d19e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1173&q=80", description: "A evolução definitiva do jogo de tiro tático mais jogado do mundo" },
    { id: 22, name: "Dota 2", price: 0, category: "strategy", platform: ["pc"], exclusive: false, image: "https://images.unsplash.com/photo-1585504198191-3f1d3d3e5d5c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1174&q=80", description: "MOBA gratuito com profundidade estratégica infinita" },
    { id: 23, name: "World of Warcraft: Dragonflight", price: 149.90, category: "rpg", platform: ["pc"], exclusive: false, image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80", description: "Nova expansão do MMORPG mais famoso do mundo" },
    { id: 24, name: "Valorant", price: 0, category: "fps", platform: ["pc"], exclusive: false, image: "https://images.unsplash.com/photo-1546519638-68e109498ffc?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1190&q=80", description: "FPS tático com personagens com habilidades únicas" },
    
    // Multiplataforma (mais jogos)
    { id: 25, name: "Elden Ring", price: 229.90, category: "rpg", platform: ["playstation", "xbox", "pc"], exclusive: false, image: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1168&q=80", description: "RPG de ação em mundo aberto dos criadores de Dark Souls" },
    { id: 26, name: "Call of Duty: Modern Warfare III", price: 299.90, category: "fps", platform: ["playstation", "xbox", "pc"], exclusive: false, image: "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80", description: "Continuação da campanha e multijogador da franquia" },
    { id: 27, name: "FIFA 24", price: 299.90, category: "sports", platform: ["playstation", "xbox", "pc", "nintendo"], exclusive: false, image: "https://images.unsplash.com/photo-1493238792000-8113da705763?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80", description: "Simulador de futebol com times e jogadores atualizados" },
    { id: 28, name: "Resident Evil 4 Remake", price: 259.90, category: "horror", platform: ["playstation", "xbox", "pc"], exclusive: false, image: "https://images.unsplash.com/photo-1534423861386-85a16f5d13fd?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80", description: "Remake do clássico de survival horror" },
    { id: 29, name: "Street Fighter 6", price: 249.90, category: "fighting", platform: ["playstation", "xbox", "pc"], exclusive: false, image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80", description: "Nova entrada na lendária série de jogos de luta" },
    { id: 30, name: "Diablo IV", price: 319.90, category: "rpg", platform: ["playstation", "xbox", "pc"], exclusive: false, image: "https://images.unsplash.com/photo-1653402280704-4b8a65f4d2c5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80", description: "RPG de ação em mundo aberto no universo de Diablo" },
    
    // Mais jogos variados
    { id: 31, name: "Assassin's Creed Mirage", price: 239.90, category: "action", platform: ["playstation", "xbox", "pc"], exclusive: false, image: "https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80", description: "Retorno às origens da franquia em Bagdá do século IX" },
    { id: 32, name: "Final Fantasy XVI", price: 299.90, category: "rpg", platform: ["playstation"], exclusive: false, image: "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1265&q=80", description: "Nova entrada na série Final Fantasy com ação em tempo real" },
    { id: 33, name: "Dead Space Remake", price: 249.90, category: "horror", platform: ["playstation", "xbox", "pc"], exclusive: false, image: "https://images.unsplash.com/photo-1534423861386-85a16f5d13fd?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80", description: "Remake do clássico de horror de sobrevivência no espaço" },
    { id: 34, name: "Hogwarts Legacy", price: 269.90, category: "adventure", platform: ["playstation", "xbox", "pc", "nintendo"], exclusive: false, image: "https://images.unsplash.com/photo-1567602901358-5ba17615aaeb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80", description: "RPG de mundo aberto no universo de Harry Potter" },
    { id: 35, name: "Mortal Kombat 1", price: 289.90, category: "fighting", platform: ["playstation", "xbox", "pc", "nintendo"], exclusive: false, image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80", description: "Reboot da série de jogos de luta com fatalities" },
    { id: 36, name: "Armored Core VI: Fires of Rubicon", price: 259.90, category: "action", platform: ["playstation", "xbox", "pc"], exclusive: false, image: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1168&q=80", description: "Ação com mechas da FromSoftware, criadores de Elden Ring" },
    
    // Jogos Indie
    { id: 37, name: "Hollow Knight: Silksong", price: 119.90, category: "indie", platform: ["playstation", "xbox", "pc", "nintendo"], exclusive: false, image: "https://images.unsplash.com/photo-1551103782-8ab07afd45c1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80", description: "Sequência do aclamado metroidvania Hollow Knight" },
    { id: 38, name: "Stray", price: 89.90, category: "indie", platform: ["playstation", "xbox", "pc"], exclusive: false, image: "https://images.unsplash.com/photo-1567602901358-5ba17615aaeb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80", description: "Aventura de um gato perdido em uma cidade cibernética" },
    { id: 39, name: "Hades", price: 79.90, category: "indie", platform: ["playstation", "xbox", "pc", "nintendo"], exclusive: false, image: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1168&q=80", description: "Roguelike de ação no submundo da mitologia grega" },
    { id: 40, name: "Celeste", price: 49.90, category: "indie", platform: ["playstation", "xbox", "pc", "nintendo"], exclusive: false, image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80", description: "Plataforma desafiador com história emocionante" },
    
    // Ainda mais jogos
    { id: 41, name: "Destiny 2: The Final Shape", price: 199.90, category: "fps", platform: ["playstation", "xbox", "pc"], exclusive: false, image: "https://images.unsplash.com/photo-1618331833071-1c0c6ee3d19e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1173&q=80", description: "Expansão final da saga da Luz e da Escuridão" },
    { id: 42, name: "Tekken 8", price: 279.90, category: "fighting", platform: ["playstation", "xbox", "pc"], exclusive: false, image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80", description: "Nova entrada na série de luta 3D da Bandai Namco" },
    { id: 43, name: "Persona 5 Royal", price: 199.90, category: "rpg", platform: ["playstation", "xbox", "pc", "nintendo"], exclusive: false, image: "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80", description: "RPG japonês sobre estudantes que se tornam ladrões fantasma" },
    { id: 44, name: "Cities: Skylines II", price: 149.90, category: "strategy", platform: ["playstation", "xbox", "pc"], exclusive: false, image: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1168&q=80", description: "Simulador de construção de cidades moderno" },
    { id: 45, name: "The Witcher 3: Wild Hunt - Complete Edition", price: 129.90, category: "rpg", platform: ["playstation", "xbox", "pc", "nintendo"], exclusive: false, image: "https://images.unsplash.com/photo-1653402280704-4b8a65f4d2c5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80", description: "RPG de mundo aberto premiado com todas as expansões" },
    { id: 46, name: "Red Dead Redemption 2", price: 189.90, category: "action", platform: ["playstation", "xbox", "pc"], exclusive: false, image: "https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80", description: "Epopeia do Velho Oeste em mundo aberto imersivo" },
    { id: 47, name: "Overwatch 2", price: 0, category: "fps", platform: ["playstation", "xbox", "pc", "nintendo"], exclusive: false, image: "https://images.unsplash.com/photo-1579546929662-711aa81148cf?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80", description: "FPS de heróis gratuito com personagens únicos" },
    { id: 48, name: "Apex Legends", price: 0, category: "fps", platform: ["playstation", "xbox", "pc", "nintendo"], exclusive: false, image: "https://images.unsplash.com/photo-1493238792000-8113da705763?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80", description: "Battle royale gratuito com personagens lendários" },
    { id: 49, name: "Cuphead", price: 69.90, category: "indie", platform: ["playstation", "xbox", "pc", "nintendo"], exclusive: false, image: "https://images.unsplash.com/photo-1551103782-8ab07afd45c1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80", description: "Run and gun com visual inspirado em desenhos animados dos anos 30" },
    { id: 50, name: "Undertale", price: 39.90, category: "indie", platform: ["playstation", "xbox", "pc", "nintendo"], exclusive: false, image: "https://images.unsplash.com/photo-1567602901358-5ba17615aaeb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80", description: "RPG único onde você não precisa matar ninguém" }
];

// Dados de consoles
// Dados de consoles - COM IMAGENS VARIADAS
const consolesData = [
    { id: 101, name: "PlayStation 5", price: 4299.90, image: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1172&q=80", description: "Console de última geração com SSD ultrarrápido e Ray Tracing" },
    { id: 102, name: "PlayStation 5 Digital Edition", price: 3799.90, image: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80", description: "Versão digital do PS5 sem leitor de discos" },
    { id: 103, name: "Xbox Series X", price: 4199.90, image: "https://images.unsplash.com/photo-1621259182978-fbf93132d53d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1332&q=80", description: "O console mais poderoso já criado, com 12 TFLOPS" },
    { id: 104, name: "Xbox Series S", price: 2499.90, image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80", description: "Console digital de próxima geração, compacto e acessível" },
    { id: 105, name: "Nintendo Switch OLED", price: 2499.90, image: "https://images.unsplash.com/photo-1580327344181-c1163234e5a0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1167&q=80", description: "Console híbrido com tela OLED de 7 polegadas" },
    { id: 106, name: "Nintendo Switch", price: 1999.90, image: "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1265&q=80", description: "Console híbrido que você pode jogar em casa ou em qualquer lugar" },
    { id: 107, name: "PlayStation VR2", price: 3299.90, image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1074&q=80", description: "Headset de realidade virtual de última geração para PS5" },
    { id: 108, name: "Steam Deck", price: 2999.90, image: "https://images.unsplash.com/photo-1661956602116-aa6865609028?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1064&q=80", description: "Console portátil para jogar sua biblioteca da Steam em qualquer lugar" }
];
// Dados de acessórios
// Dados de acessórios - COM IMAGENS VARIADAS
const accessoriesData = [
    { id: 201, name: "Headset Gamer Wireless PlayStation", price: 699.90, image: "https://images.unsplash.com/photo-1585298721221-87b8d9d4ba1c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1064&q=80", description: "Headset com som surround 3D e microfone retrátil para PS5" },
    { id: 202, name: "Controle DualSense PS5", price: 499.90, image: "https://images.unsplash.com/photo-1600080972464-8e5f35f63d08?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1074&q=80", description: "Controle com feedback tátil e gatilhos adaptativos" },
    { id: 203, name: "Controle Xbox Wireless", price: 459.90, image: "https://images.unsplash.com/photo-1593305841991-05c297ba4575?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1057&q=80", description: "Controle sem fio para Xbox Series X|S e Xbox One" },
    { id: 204, name: "Teclado Mecânico Gamer RGB", price: 399.90, image: "https://images.unsplash.com/photo-1541140532154-b024d705b90a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1176&q=80", description: "Teclado mecânico com iluminação RGB personalizável e switches rápidos" },
    { id: 205, name: "Mouse Gamer Ergonômico", price: 249.90, image: "https://images.unsplash.com/photo-1527814050087-3793815479db?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1128&q=80", description: "Mouse com 8 botões programáveis e sensor de 16.000 DPI" },
    { id: 206, name: "Cadeira Gamer Profissional", price: 1499.90, image: "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1031&q=80", description: "Cadeira ergonômica com apoio lombar, cervical e reclinação 180°" },
    { id: 207, name: "Monitor Gamer 144Hz 27\"", price: 1899.90, image: "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1142&q=80", description: "Monitor de 27 polegadas com taxa de atualização de 144Hz e 1ms" },
    { id: 208, name: "Nintendo Switch Pro Controller", price: 399.90, image: "https://images.unsplash.com/photo-1551103782-8ab07afd45c1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80", description: "Controle profissional para Nintendo Switch com maior conforto" }
];

// Carrinho de compras
let cart = JSON.parse(localStorage.getItem('gameStoreCart')) || [];
let cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
let currentGamesDisplay = 12; // Quantidade inicial de jogos a mostrar

// Inicialização quando o DOM estiver carregado
document.addEventListener('DOMContentLoaded', function() {
    // Inicializar elementos da interface
    initNavigation();
    initCart();
    loadAllGames();
    loadConsoles();
    loadAccessories();
    initCountdown();
    initFilters();
    initSearch();
    initSort();
    initPlatformCards();
    initSlider();
    loadTopSellers();
    initNewsletter();
    updateCartCount();
    
    // Exibir aba inicial
    showTab('home');
});

// Sistema de navegação por abas
function initNavigation() {
    // Adicionar eventos aos links de navegação
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const tabId = this.getAttribute('data-tab');
            showTab(tabId);
            
            // Atualizar navegação ativa
            document.querySelectorAll('.nav-link').forEach(navLink => {
                navLink.classList.remove('active');
            });
            this.classList.add('active');
            
            // Fechar menu mobile se estiver aberto
            const navLinks = document.querySelector('.nav-links');
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
            }
        });
    });
    
    // Evento para o ícone do carrinho
    document.getElementById('cartIcon').addEventListener('click', function(e) {
        e.preventDefault();
        showTab('cart');
        
        // Atualizar navegação ativa
        document.querySelectorAll('.nav-link').forEach(navLink => {
            navLink.classList.remove('active');
        });
        document.querySelector('[data-tab="cart"]').classList.add('active');
    });
    
    // Evento para links do footer
    document.querySelectorAll('footer a[data-tab]').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const tabId = this.getAttribute('data-tab');
            showTab(tabId);
            
            // Atualizar navegação ativa
            document.querySelectorAll('.nav-link').forEach(navLink => {
                navLink.classList.remove('active');
            });
            document.querySelector(`[data-tab="${tabId}"]`).classList.add('active');
        });
    });
    
    // Evento para botão do menu mobile
    document.getElementById('menuToggle').addEventListener('click', function() {
        document.querySelector('.nav-links').classList.toggle('active');
    });
}

// Inicializar cards de plataformas
function initPlatformCards() {
    document.querySelectorAll('.platform-card').forEach(card => {
        card.addEventListener('click', function() {
            const tabId = this.getAttribute('data-tab');
            showTab(tabId);
            
            // Atualizar navegação ativa
            document.querySelectorAll('.nav-link').forEach(navLink => {
                navLink.classList.remove('active');
            });
            document.querySelector(`[data-tab="${tabId}"]`).classList.add('active');
        });
    });
}

// Mostrar aba específica
function showTab(tabId) {
    // Esconder todas as abas
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.remove('active');
    });
    
    // Mostrar aba solicitada
    const targetTab = document.getElementById(tabId);
    if (targetTab) {
        targetTab.classList.add('active');
        
        // Rolagem suave para o topo da aba
        window.scrollTo({
            top: targetTab.offsetTop - 100,
            behavior: 'smooth'
        });
        
        // Carregar conteúdo específico da aba se necessário
        if (tabId === 'playstation') {
            loadPlaystationGames();
        } else if (tabId === 'xbox') {
            loadXboxGames();
        } else if (tabId === 'nintendo') {
            loadNintendoGames();
        } else if (tabId === 'pc') {
            loadPCGames();
        } else if (tabId === 'cart') {
            updateCartDisplay();
        }
    }
}

// Sistema de carrinho de compras
function initCart() {
    // Adicionar eventos aos botões "Adicionar ao Carrinho"
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('add-to-cart') || e.target.closest('.btn-cart')) {
            const button = e.target.classList.contains('add-to-cart') ? e.target : e.target.closest('.btn-cart');
            const gameCard = button.closest('.product-card');
            const gameName = gameCard.querySelector('h3').textContent;
            const gamePrice = parseFloat(button.getAttribute('data-price') || gameCard.querySelector('.current-price').textContent.replace('R$ ', '').replace('.', '').replace(',', '.'));
            
            addToCart(gameName, gamePrice, 1);
            showConfirmationModal(gameName);
        }
    });
    
    // Evento para botões "Ver Detalhes"
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('btn-view') || e.target.closest('.btn-view')) {
            const button = e.target.classList.contains('btn-view') ? e.target : e.target.closest('.btn-view');
            const gameCard = button.closest('.product-card');
            const gameName = gameCard.querySelector('h3').textContent;
            const game = gamesData.find(g => g.name === gameName);
            
            if (game) {
                showProductModal(game);
            }
        }
    });
    
    // Evento para finalizar compra
    document.getElementById('checkoutBtn').addEventListener('click', function() {
        if (cart.length === 0) {
            alert('Seu carrinho está vazio!');
            return;
        }
        
        const total = parseFloat(document.getElementById('total').textContent.replace('R$ ', '').replace('.', '').replace(',', '.'));
        
        alert(`Compra finalizada com sucesso! Total: R$ ${total.toFixed(2).replace('.', ',')}\nObrigado por comprar na GameStore.`);
        clearCart();
        showTab('home');
    });
    
    // Evento para limpar carrinho
    document.getElementById('clearCartBtn').addEventListener('click', function() {
        if (cart.length === 0) {
            alert('Seu carrinho já está vazio!');
            return;
        }
        
        if (confirm('Tem certeza que deseja limpar seu carrinho?')) {
            clearCart();
        }
    });
    
    // Evento para aplicar cupom
    document.getElementById('applyCoupon').addEventListener('click', function() {
        const couponCode = document.getElementById('couponCode').value.toUpperCase();
        let discount = 0;
        
        if (couponCode === 'GAME10') {
            discount = 0.10; // 10% de desconto
            alert('Cupom GAME10 aplicado! 10% de desconto concedido.');
        } else if (couponCode === 'FIRSTBUY') {
            discount = 0.15; // 15% de desconto
            alert('Cupom FIRSTBUY aplicado! 15% de desconto concedido.');
        } else if (couponCode === 'FREESHIP') {
            // Frete grátis será aplicado no cálculo
            alert('Cupom FREESHIP aplicado! Frete grátis concedido.');
        } else if (couponCode) {
            alert('Cupom inválido ou expirado.');
            document.getElementById('couponCode').value = '';
            return;
        }
        
        // Atualizar carrinho com desconto
        updateCartDisplay();
    });
    
    // Evento para o modal
    document.querySelector('.close-modal').addEventListener('click', function() {
        document.getElementById('confirmationModal').style.display = 'none';
    });
    
    document.getElementById('continueShopping').addEventListener('click', function() {
        document.getElementById('confirmationModal').style.display = 'none';
    });
    
    document.getElementById('goToCart').addEventListener('click', function() {
        document.getElementById('confirmationModal').style.display = 'none';
        showTab('cart');
    });
    
    // Fechar modal ao clicar fora
    window.addEventListener('click', function(e) {
        const modal = document.getElementById('confirmationModal');
        if (e.target === modal) {
            modal.style.display = 'none';
        }
        
        const productModal = document.getElementById('productModal');
        if (e.target === productModal) {
            productModal.style.display = 'none';
        }
    });
    
    // Fechar modal de produto
    document.querySelectorAll('.close-modal').forEach(btn => {
        btn.addEventListener('click', function() {
            this.closest('.modal').style.display = 'none';
        });
    });
}

// Adicionar item ao carrinho
function addToCart(name, price, quantity) {
    // Verificar se o item já está no carrinho
    const existingItem = cart.find(item => item.name === name);
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            id: Date.now(), // ID único baseado no timestamp
            name: name,
            price: price,
            quantity: quantity
        });
    }
    
    // Atualizar contador do carrinho
    updateCartCount();
    
    // Salvar carrinho no localStorage
    saveCart();
}

// Atualizar contador do carrinho
function updateCartCount() {
    cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cartCount').textContent = cartCount;
}

// Atualizar exibição do carrinho
function updateCartDisplay() {
    const cartItemsContainer = document.getElementById('cartItems');
    const subtotalElement = document.getElementById('subtotal');
    const shippingElement = document.getElementById('shipping');
    const discountElement = document.getElementById('discount');
    const totalElement = document.getElementById('total');
    const itemCountElement = document.getElementById('itemCount');
    
    // Se o carrinho estiver vazio
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-cart"></i>
                <h3>Seu carrinho está vazio</h3>
                <p>Adicione itens para continuar</p>
                <a href="#" class="btn btn-primary" data-tab="games">Explorar Jogos</a>
            </div>
        `;
        
        subtotalElement.textContent = 'R$ 0,00';
        shippingElement.textContent = 'R$ 0,00';
        discountElement.textContent = '- R$ 0,00';
        totalElement.textContent = 'R$ 0,00';
        itemCountElement.textContent = '0';
        return;
    }
    
    // Calcular subtotal
    let subtotal = 0;
    let totalItems = 0;
    
    // Construir HTML dos itens do carrinho
    let cartItemsHTML = '';
    
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        subtotal += itemTotal;
        totalItems += item.quantity;
        
        cartItemsHTML += `
            <div class="cart-item" data-id="${item.id}">
                <div class="cart-item-image">
                    <img src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80" alt="${item.name}">
                </div>
                <div class="cart-item-details">
                    <h4 class="cart-item-title">${item.name}</h4>
                    <div class="cart-item-platform">
                        <span class="platform-tag tag-ps"><i class="fab fa-playstation"></i></span>
                    </div>
                    <div class="cart-item-price">R$ ${item.price.toFixed(2).replace('.', ',')}</div>
                    <div class="cart-item-controls">
                        <div class="quantity-controls">
                            <button class="quantity-btn decrease">-</button>
                            <span class="quantity">${item.quantity}</span>
                            <button class="quantity-btn increase">+</button>
                        </div>
                        <button class="remove-item"><i class="fas fa-trash"></i> Remover</button>
                    </div>
                </div>
            </div>
        `;
    });
    
    // Calcular frete (grátis para compras acima de R$ 300)
    const couponCode = document.getElementById('couponCode').value.toUpperCase();
    let shipping = subtotal >= 300 || couponCode === 'FREESHIP' ? 0 : 19.90;
    
    // Calcular desconto
    let discount = 0;
    if (couponCode === 'GAME10') {
        discount = subtotal * 0.10;
    } else if (couponCode === 'FIRSTBUY') {
        discount = subtotal * 0.15;
    }
    
    const total = subtotal + shipping - discount;
    
    // Atualizar a interface
    cartItemsContainer.innerHTML = cartItemsHTML;
    subtotalElement.textContent = `R$ ${subtotal.toFixed(2).replace('.', ',')}`;
    shippingElement.textContent = shipping === 0 ? 'Grátis' : `R$ ${shipping.toFixed(2).replace('.', ',')}`;
    discountElement.textContent = discount === 0 ? '- R$ 0,00' : `- R$ ${discount.toFixed(2).replace('.', ',')}`;
    totalElement.textContent = `R$ ${total.toFixed(2).replace('.', ',')}`;
    itemCountElement.textContent = totalItems;
    
    // Adicionar eventos aos controles dos itens do carrinho
    document.querySelectorAll('.decrease').forEach(button => {
        button.addEventListener('click', function() {
            const itemId = parseInt(this.closest('.cart-item').getAttribute('data-id'));
            updateCartItemQuantity(itemId, -1);
        });
    });
    
    document.querySelectorAll('.increase').forEach(button => {
        button.addEventListener('click', function() {
            const itemId = parseInt(this.closest('.cart-item').getAttribute('data-id'));
            updateCartItemQuantity(itemId, 1);
        });
    });
    
    document.querySelectorAll('.remove-item').forEach(button => {
        button.addEventListener('click', function() {
            const itemId = parseInt(this.closest('.cart-item').getAttribute('data-id'));
            removeCartItem(itemId);
        });
    });
}

// Atualizar quantidade de um item no carrinho
function updateCartItemQuantity(itemId, change) {
    const itemIndex = cart.findIndex(item => item.id === itemId);
    
    if (itemIndex !== -1) {
        cart[itemIndex].quantity += change;
        
        // Remover item se a quantidade for zero ou menos
        if (cart[itemIndex].quantity <= 0) {
            cart.splice(itemIndex, 1);
        }
        
        // Atualizar interface e salvar
        updateCartCount();
        updateCartDisplay();
        saveCart();
    }
}

// Remover item do carrinho
function removeCartItem(itemId) {
    cart = cart.filter(item => item.id !== itemId);
    
    // Atualizar interface e salvar
    updateCartCount();
    updateCartDisplay();
    saveCart();
}

// Limpar carrinho
function clearCart() {
    cart = [];
    document.getElementById('couponCode').value = '';
    updateCartCount();
    updateCartDisplay();
    saveCart();
}

// Salvar carrinho no localStorage
function saveCart() {
    localStorage.setItem('gameStoreCart', JSON.stringify(cart));
}

// Modal de confirmação
function showConfirmationModal(productName) {
    document.getElementById('modalTitle').textContent = 'Item Adicionado!';
    document.getElementById('modalMessage').textContent = `${productName} foi adicionado ao seu carrinho com sucesso.`;
    document.getElementById('confirmationModal').style.display = 'flex';
}

// Modal de produto
function showProductModal(game) {
    const modalBody = document.getElementById('productModalBody');
    
    // Determinar as plataformas
    let platformsHTML = '';
    if (game.platform.includes('playstation')) {
        platformsHTML += '<span class="platform-tag tag-ps"><i class="fab fa-playstation"></i> PS5/PS4</span>';
    }
    if (game.platform.includes('xbox')) {
        platformsHTML += '<span class="platform-tag tag-xbox"><i class="fab fa-xbox"></i> Xbox</span>';
    }
    if (game.platform.includes('nintendo')) {
        platformsHTML += '<span class="platform-tag tag-nintendo"><i class="fas fa-gamepad"></i> Switch</span>';
    }
    if (game.platform.includes('pc')) {
        platformsHTML += '<span class="platform-tag tag-pc"><i class="fas fa-desktop"></i> PC</span>';
    }
    
    // Verificar se é gratuito
    const priceHTML = game.price === 0 
        ? '<div class="product-modal-price">Gratuito</div>'
        : `<div class="product-modal-price">R$ ${game.price.toFixed(2).replace('.', ',')}</div>`;
    
    modalBody.innerHTML = `
        <div class="product-modal-image">
            <img src="${game.image}" alt="${game.name}">
        </div>
        <div class="product-modal-info">
            <h3>${game.name}</h3>
            <div class="product-modal-platforms">
                ${platformsHTML}
            </div>
            <p class="product-modal-description">${game.description}</p>
            ${priceHTML}
            <div class="product-modal-actions">
                <button class="btn btn-primary add-to-cart" data-price="${game.price}">Adicionar ao Carrinho</button>
                <button class="btn btn-secondary" onclick="document.getElementById('productModal').style.display='none'">Continuar Comprando</button>
            </div>
        </div>
    `;
    
    document.getElementById('productModal').style.display = 'flex';
}

// Carregar todos os jogos
function loadAllGames() {
    const allGamesGrid = document.getElementById('allGamesGrid');
    displayGames(gamesData.slice(0, currentGamesDisplay), allGamesGrid);
    
    // Evento para "Carregar Mais"
    document.getElementById('loadMoreGames').addEventListener('click', function() {
        currentGamesDisplay += 12;
        if (currentGamesDisplay >= gamesData.length) {
            currentGamesDisplay = gamesData.length;
            this.style.display = 'none';
        }
        displayGames(gamesData.slice(0, currentGamesDisplay), allGamesGrid);
    });
}

// Carregar jogos PlayStation
function loadPlaystationGames() {
    const playstationGrid = document.getElementById('playstationGrid');
    const playstationGames = gamesData.filter(game => game.platform.includes('playstation'));
    displayGames(playstationGames, playstationGrid);
}

// Carregar jogos Xbox
function loadXboxGames() {
    const xboxGrid = document.getElementById('xboxGrid');
    const xboxGames = gamesData.filter(game => game.platform.includes('xbox'));
    displayGames(xboxGames, xboxGrid);
}

// Carregar jogos Nintendo
function loadNintendoGames() {
    const nintendoGrid = document.getElementById('nintendoGrid');
    const nintendoGames = gamesData.filter(game => game.platform.includes('nintendo'));
    displayGames(nintendoGames, nintendoGrid);
}

// Carregar jogos PC
function loadPCGames() {
    const pcGrid = document.getElementById('pcGrid');
    const pcGames = gamesData.filter(game => game.platform.includes('pc'));
    displayGames(pcGames, pcGrid);
}

// Exibir jogos em uma grid
function displayGames(games, gridElement) {
    let gamesHTML = '';
    
    games.forEach(game => {
        // Determinar se tem desconto (30% de chance)
        const hasDiscount = Math.random() > 0.7;
        const discountPercent = hasDiscount ? Math.floor(Math.random() * 30) + 10 : 0;
        const discountedPrice = hasDiscount ? game.price * (1 - discountPercent/100) : game.price;
        
        // Determinar badges
        let badgesHTML = '';
        if (game.exclusive) {
            badgesHTML += '<span class="product-badge badge-exclusive">Exclusivo</span>';
        }
        if (game.id <= 6) { // Novos lançamentos (exemplo)
            badgesHTML += '<span class="product-badge badge-new">Novo</span>';
        }
        if (hasDiscount) {
            badgesHTML += `<span class="product-badge badge-sale">-${discountPercent}%</span>`;
        }
        
        // Determinar plataformas
        let platformsHTML = '';
        if (game.platform.includes('playstation')) {
            platformsHTML += '<span class="platform-tag tag-ps" title="PlayStation"><i class="fab fa-playstation"></i></span>';
        }
        if (game.platform.includes('xbox')) {
            platformsHTML += '<span class="platform-tag tag-xbox" title="Xbox"><i class="fab fa-xbox"></i></span>';
        }
        if (game.platform.includes('nintendo')) {
            platformsHTML += '<span class="platform-tag tag-nintendo" title="Nintendo"><i class="fas fa-gamepad"></i></span>';
        }
        if (game.platform.includes('pc')) {
            platformsHTML += '<span class="platform-tag tag-pc" title="PC"><i class="fas fa-desktop"></i></span>';
        }
        
        // Preço HTML
        let priceHTML = '';
        if (game.price === 0) {
            priceHTML = '<div class="current-price">Gratuito</div>';
        } else if (hasDiscount) {
            priceHTML = `
                <div class="price">
                    <span class="old-price">R$ ${game.price.toFixed(2).replace('.', ',')}</span>
                    <span class="current-price">R$ ${discountedPrice.toFixed(2).replace('.', ',')}</span>
                    <span class="discount-percent">-${discountPercent}%</span>
                </div>
            `;
        } else {
            priceHTML = `<div class="current-price">R$ ${game.price.toFixed(2).replace('.', ',')}</div>`;
        }
        
        gamesHTML += `
            <div class="product-card" data-category="${game.category}">
                <div class="product-image">
                    <img src="${game.image}" alt="${game.name}">
                    ${badgesHTML}
                    <div class="platform-tags">
                        ${platformsHTML}
                    </div>
                </div>
                <div class="product-info">
                    <h3>${game.name}</h3>
                    <div class="product-category">
                        <i class="fas fa-tag"></i> ${getCategoryName(game.category)}
                    </div>
                    ${priceHTML}
                    <div class="product-actions">
                        <button class="btn btn-view">Ver Detalhes</button>
                        <button class="btn btn-cart add-to-cart" data-price="${hasDiscount ? discountedPrice : game.price}">
                            <i class="fas fa-shopping-cart"></i>
                        </button>
                    </div>
                </div>
            </div>
        `;
    });
    
    gridElement.innerHTML = gamesHTML;
}

// Carregar consoles
function loadConsoles() {
    const consolesGrid = document.querySelector('.consoles-grid');
    let consolesHTML = '';
    
    consolesData.forEach(console => {
        consolesHTML += `
            <div class="product-card">
                <div class="product-image">
                    <img src="${console.image}" alt="${console.name}">
                </div>
                <div class="product-info">
                    <h3>${console.name}</h3>
                    <p class="product-description">${console.description}</p>
                    <div class="product-price">
                        <span class="current-price">R$ ${console.price.toFixed(2).replace('.', ',')}</span>
                    </div>
                    <button class="btn btn-secondary add-to-cart" data-price="${console.price}">Adicionar ao Carrinho</button>
                </div>
            </div>
        `;
    });
    
    consolesGrid.innerHTML = consolesHTML;
}

// Carregar acessórios
function loadAccessories() {
    const accessoriesGrid = document.querySelector('.accessories-grid');
    let accessoriesHTML = '';
    
    accessoriesData.forEach(accessory => {
        // Adicionar desconto aleatório (20% de chance)
        const hasDiscount = Math.random() > 0.8;
        const discountPercent = 15;
        const discountedPrice = hasDiscount ? accessory.price * (1 - discountPercent/100) : accessory.price;
        
        let priceHTML = '';
        if (hasDiscount) {
            priceHTML = `
                <div class="price">
                    <span class="old-price">R$ ${accessory.price.toFixed(2).replace('.', ',')}</span>
                    <span class="current-price">R$ ${discountedPrice.toFixed(2).replace('.', ',')}</span>
                    <span class="discount-percent">-${discountPercent}%</span>
                </div>
            `;
        } else {
            priceHTML = `<div class="current-price">R$ ${accessory.price.toFixed(2).replace('.', ',')}</div>`;
        }
        
        accessoriesHTML += `
            <div class="product-card">
                <div class="product-image">
                    <img src="${accessory.image}" alt="${accessory.name}">
                    ${hasDiscount ? '<span class="product-badge badge-sale">-15%</span>' : ''}
                </div>
                <div class="product-info">
                    <h3>${accessory.name}</h3>
                    <p class="product-description">${accessory.description}</p>
                    ${priceHTML}
                    <button class="btn btn-secondary add-to-cart" data-price="${hasDiscount ? discountedPrice : accessory.price}">Adicionar ao Carrinho</button>
                </div>
            </div>
        `;
    });
    
    accessoriesGrid.innerHTML = accessoriesHTML;
}

// Carregar mais vendidos
function loadTopSellers() {
    const topSellersGrid = document.getElementById('topSellersGrid');
    // Selecionar 6 jogos aleatórios como "mais vendidos"
    const topSellers = [...gamesData].sort(() => Math.random() - 0.5).slice(0, 6);
    displayGames(topSellers, topSellersGrid);
}

// Obter nome da categoria
function getCategoryName(category) {
    const categories = {
        'action': 'Ação',
        'rpg': 'RPG',
        'fps': 'FPS',
        'sports': 'Esportes',
        'adventure': 'Aventura',
        'racing': 'Corrida',
        'strategy': 'Estratégia',
        'horror': 'Terror',
        'fighting': 'Luta',
        'simulation': 'Simulação',
        'indie': 'Indie'
    };
    
    return categories[category] || category;
}

// Sistema de contagem regressiva
function initCountdown() {
    // Definir o tempo final (24 horas a partir de agora)
    const countDownDate = new Date();
    countDownDate.setHours(countDownDate.getHours() + 24);
    
    function updateCountdown() {
        const now = new Date().getTime();
        const distance = countDownDate - now;
        
        // Calcular horas, minutos e segundos
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);
        
        // Atualizar elementos HTML
        document.getElementById("hours").textContent = hours.toString().padStart(2, '0');
        document.getElementById("minutes").textContent = minutes.toString().padStart(2, '0');
        document.getElementById("seconds").textContent = seconds.toString().padStart(2, '0');
        
        // Se a contagem regressiva terminar
        if (distance < 0) {
            clearInterval(countdownInterval);
            document.getElementById("countdown").innerHTML = "Promoção encerrada!";
        }
    }
    
    // Atualizar a cada segundo
    updateCountdown();
    const countdownInterval = setInterval(updateCountdown, 1000);
}

// Sistema de filtros
function initFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Ativar botão clicado
            const parent = this.closest('.filters');
            parent.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // Filtrar jogos
            const filter = this.getAttribute('data-filter');
            filterGamesByCategory(filter, this.closest('.tab-content').id);
        });
    });
}

// Filtrar jogos por categoria
function filterGamesByCategory(category, tabId) {
    let games = [];
    let gridElement = null;
    
    // Determinar quais jogos filtrar baseado na aba atual
    if (tabId === 'games') {
        games = gamesData;
        gridElement = document.getElementById('allGamesGrid');
    } else if (tabId === 'playstation') {
        games = gamesData.filter(game => game.platform.includes('playstation'));
        gridElement = document.getElementById('playstationGrid');
    } else if (tabId === 'xbox') {
        games = gamesData.filter(game => game.platform.includes('xbox'));
        gridElement = document.getElementById('xboxGrid');
    } else if (tabId === 'nintendo') {
        games = gamesData.filter(game => game.platform.includes('nintendo'));
        gridElement = document.getElementById('nintendoGrid');
    } else if (tabId === 'pc') {
        games = gamesData.filter(game => game.platform.includes('pc'));
        gridElement = document.getElementById('pcGrid');
    } else {
        return;
    }
    
    // Filtrar por categoria se não for "todos"
    if (category !== 'all') {
        if (tabId === 'playstation' || tabId === 'xbox') {
            // Filtros especiais para PlayStation e Xbox
            if (category === 'exclusive') {
                games = games.filter(game => game.exclusive);
            } else if (category === 'ps5' || category === 'series-x') {
                // Para este exemplo, considerar todos os jogos como compatíveis
                games = games;
            } else if (category === 'gamepass') {
                // Simular jogos no Game Pass (20% de chance)
                games = games.filter(() => Math.random() > 0.8);
            } else if (category === 'ps4' || category === 'xbox-one') {
                games = games;
            } else if (category === 'vr') {
                games = games.filter(game => game.category === 'action' || game.category === 'adventure');
            }
        } else {
            // Filtro por categoria normal
            games = games.filter(game => game.category === category);
        }
    }
    
    // Exibir jogos filtrados
    if (gridElement) {
        if (tabId === 'games') {
            displayGames(games.slice(0, currentGamesDisplay), gridElement);
        } else {
            displayGames(games, gridElement);
        }
    }
}

// Sistema de busca
function initSearch() {
    const searchInput = document.getElementById('gameSearch');
    
    searchInput.addEventListener('input', function() {
        const searchTerm = this.value.toLowerCase();
        const gamesGrid = document.getElementById('allGamesGrid');
        
        if (searchTerm.length === 0) {
            displayGames(gamesData.slice(0, currentGamesDisplay), gamesGrid);
            return;
        }
        
        const filteredGames = gamesData.filter(game => 
            game.name.toLowerCase().includes(searchTerm) || 
            game.category.toLowerCase().includes(searchTerm) ||
            game.description.toLowerCase().includes(searchTerm)
        );
        
        displayGames(filteredGames, gamesGrid);
    });
}

// Sistema de ordenação
function initSort() {
    const sortSelect = document.getElementById('sortGames');
    
    sortSelect.addEventListener('change', function() {
        const sortValue = this.value;
        let sortedGames = [...gamesData];
        
        switch(sortValue) {
            case 'name':
                sortedGames.sort((a, b) => a.name.localeCompare(b.name));
                break;
            case 'price-low':
                sortedGames.sort((a, b) => a.price - b.price);
                break;
            case 'price-high':
                sortedGames.sort((a, b) => b.price - a.price);
                break;
            case 'popularity':
                // Simular popularidade (jogos com ID menor são mais populares)
                sortedGames.sort((a, b) => a.id - b.id);
                break;
            case 'release':
                // Simular lançamento recente (jogos com ID maior são mais recentes)
                sortedGames.sort((a, b) => b.id - a.id);
                break;
        }
        
        const gamesGrid = document.getElementById('allGamesGrid');
        displayGames(sortedGames.slice(0, currentGamesDisplay), gamesGrid);
    });
}

// Inicializar slider de lançamentos
// Inicializar slider de lançamentos com imagens variadas
function initSlider() {
    const sliderTrack = document.querySelector('.slider-track');
    const slides = [
        {
            image: 'https://image.api.playstation.com/vulcan/ap/rnd/202412/1011/2f394381118d051422d9d8da9e9ea7f9bc300c6b746483c6.jpg',
            title: 'Clair Obscur Expedition 33 - Disponível Agora',
            description: 'Clair Obscur: Expedition 33 é um jogo eletrônico de RPG de 2025 desenvolvido pela Sandfall Interactive e publicado pela Kepler Interactive.'
        },
        {
            image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRdHPlkI-IybzGmVX6pyRikxpuuC3_q_hksIA&s',
            title: 'Death Stranding 2: On the Beach',
            description: 'Acompanhe Sam no próximo capítulo de sua jornada, enquanto ele tenta conectar a Austrália à Rede Quiral. Enfrente um ambiente dinâmico com ciclos de dia e noite, desastres naturais, como terremotos, tempestades de areia e incêndios florestais, além da chuva temporal, que envelhece instantaneamente tudo o que toca.'
        },
        {
            image: 'https://image.api.playstation.com/vulcan/ap/rnd/202508/2505/66f43d82a3d31493a2b3edec5359872e45c0c097115a9fbd.png',
            title: 'Hollow Knight: Silksong',
            description: 'é um Metroidvania aclamado, lançado em 4 de setembro de 2025 pela Team Cherry, focando na personagem Hornet em um novo reino, Pharloom. Com jogabilidade mais ágil, vasta exploração, mais de 40 chefes e um sistema de ferramentas aprimorado, o jogo é uma sequência independente de Hollow Knight.'
        },
        {
            image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80',
            title: 'Marvel\'s Spider-Man 2',
            description: 'Peter Parker e Miles Morales unem forças contra novos vilões em Nova York expandida.'
        }
    ];
    
    // Criar slides
    let slidesHTML = '';
    slides.forEach(slide => {
        slidesHTML += `
            <div class="slider-slide">
                <img src="${slide.image}" alt="${slide.title}">
                <div class="slide-content">
                    <h3>${slide.title}</h3>
                    <p>${slide.description}</p>
                    <a href="#" class="btn btn-primary" data-tab="games">Comprar Agora</a>
                </div>
            </div>
        `;
    });
    
    sliderTrack.innerHTML = slidesHTML;
    
    // Configurar botões do slider
    const prevBtn = document.querySelector('.slider-btn.prev');
    const nextBtn = document.querySelector('.slider-btn.next');
    let currentSlide = 0;
    
    function updateSlider() {
        sliderTrack.style.transform = `translateX(-${currentSlide * 100}%)`;
    }
    
    prevBtn.addEventListener('click', function() {
        currentSlide = (currentSlide === 0) ? slides.length - 1 : currentSlide - 1;
        updateSlider();
    });
    
    nextBtn.addEventListener('click', function() {
        currentSlide = (currentSlide === slides.length - 1) ? 0 : currentSlide + 1;
        updateSlider();
    });
    
    // Auto-play do slider
    setInterval(() => {
        currentSlide = (currentSlide === slides.length - 1) ? 0 : currentSlide + 1;
        updateSlider();
    }, 5000);
}
    
    // Criar slides
    let slidesHTML = '';
    slides.forEach(slide => {
        slidesHTML += `
            <div class="slider-slide">
                <img src="${slide.image}" alt="${slide.title}">
                <div class="slide-content">
                    <h3>${slide.title}</h3>
                    <p>${slide.description}</p>
                    <a href="#" class="btn btn-primary" data-tab="games">Comprar Agora</a>
                </div>
            </div>
        `;
    });
    
    sliderTrack.innerHTML = slidesHTML;
    
    // Configurar botões do slider
    const prevBtn = document.querySelector('.slider-btn.prev');
    const nextBtn = document.querySelector('.slider-btn.next');
    let currentSlide = 0;
    
    function updateSlider() {
        sliderTrack.style.transform = `translateX(-${currentSlide * 100}%)`;
    }
    
    prevBtn.addEventListener('click', function() {
        currentSlide = (currentSlide === 0) ? slides.length - 1 : currentSlide - 1;
        updateSlider();
    });
    
    nextBtn.addEventListener('click', function() {
        currentSlide = (currentSlide === slides.length - 1) ? 0 : currentSlide + 1;
        updateSlider();
    });
    
    // Auto-play do slider
    setInterval(() => {
        currentSlide = (currentSlide === slides.length - 1) ? 0 : currentSlide + 1;
        updateSlider();
    }, 5000);


// Inicializar newsletter
function initNewsletter() {
    document.getElementById('subscribeBtn').addEventListener('click', function() {
        const email = document.getElementById('newsletterEmail').value;
        
        if (!email || !email.includes('@')) {
            alert('Por favor, insira um e-mail válido.');
            return;
        }
        
        alert(`Obrigado por se inscrever! Em breve você receberá nossas melhores ofertas no e-mail: ${email}`);
        document.getElementById('newsletterEmail').value = '';
    });
}