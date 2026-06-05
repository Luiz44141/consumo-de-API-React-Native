import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, FlatList, Image, ActivityIndicator, SafeAreaView, StatusBar } from 'react-native';

export default function App() {
  // Guarda a lista de pokémons que a gente vai buscar na API
  type Pokemon = { name: string; url: string };
  const [pokemons, setPokemons] = useState<Pokemon[]>([]);
  
  // Controla aquela "rodinha" de carregamento 
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    buscarDados();
  }, []);

  const buscarDados = async () => {
    try {
      // Batendo na porta da API pública para pedir os 20 primeiros resultados
      const resposta = await fetch('https://pokeapi.co/api/v2/pokemon?limit=20');
      const dados = await resposta.json();

      setPokemons(dados.results);
    } catch (erro) {
      console.error("Erroao buscar os dados:", erro);
    } finally {
      setLoading(false);
    }
  };

  // Função responsável por desenhar cada item da nossa lista na tela
  const renderizarItem = ({ item }) => {
    const id = item.url.split('/')[6];
    
    // Montando a URL para buscar a oficial do pokémon usando o ID que pegamos acima
    const imageUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;

    return (
      <View style={styles.cartao}>
        <Image source={{ uri: imageUrl }} style={styles.imagem} />
        
        {/* O nome vem todo minúsculo da API, então a gente coloca a primeira letra em maiúscula pra ficar bonito */}
        <Text style={styles.nome}>
          {item.name.charAt(0).toUpperCase() + item.name.slice(1)}
        </Text>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Deixa os ícones de bateria e sinal escuros para contrastar com o fundo claro */}
      <StatusBar barStyle="dark-content" backgroundColor="#f4f4f5" />
      
      <Text style={styles.titulo}>Consumo de API</Text>

      {/* Se estiver carregando, mostra o indicador. Se não, mostra a nossa lista */}
      {loading ? (
        <View style={styles.centro}>
          <ActivityIndicator size="large" color="#ef4444" />
          <Text style={styles.textoCarregando}>Buscando os dados, guenta aí...</Text>
        </View>
      ) : (
        <FlatList
          data={pokemons}
          keyExtractor={(item) => item.name}
          renderItem={renderizarItem}
          contentContainerStyle={styles.lista}
          showsVerticalScrollIndicator={false} // Esconde a barra de scroll
        />
      )}
    </SafeAreaView>
  );
}

// interface moderna e agradável
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f4f4f5', 
  },
  centro: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 40,
    marginBottom: 20,
    color: '#18181b',
  },
  textoCarregando: {
    marginTop: 15,
    fontSize: 16,
    color: '#71717a',
  },
  lista: {
    paddingHorizontal: 20,
    paddingBottom: 30, // Um espaço extra no final pra lista não colar no rodapé do cell
  },
  cartao: {
    flexDirection: 'row', // Coloca a imagem e o texto lado a lado
    alignItems: 'center',
    backgroundColor: '#ffffff',
    padding: 15,
    marginBottom: 12,
    borderRadius: 16, 
    // Uma sommbra pra destacar o card com efeito de profundidade
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2, 
  },
  imagem: {
    width: 65,
    height: 65,
    marginRight: 15,
    backgroundColor: '#f4f4f5', 
    borderRadius: 35,
  },
  nome: {
    fontSize: 18,
    fontWeight: '600',
    color: '#27272a',
  },
});