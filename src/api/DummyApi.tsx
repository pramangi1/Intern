import React, { useEffect, useState } from 'react';
import { View, Text, Button, Modal, StyleSheet, ActivityIndicator, Alert } from 'react-native';

type QuoteType = {
  quote: string;
  author: string;
};

const colors = ['#e3f2fd', '#e8f5e9', '#fff3e0', '#fce4ec', '#ede7f6', '#fff9c4'];

const QuotesApp = () => {
  const [quotes, setQuotes] = useState<QuoteType[]>([]);
  const [currentQuote, setCurrentQuote] = useState<QuoteType | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [modalVisible, setModalVisible] = useState<boolean>(false);
  const [bgColor, setBgColor] = useState<string>(colors[0]);

  useEffect(() => {
    fetchQuotes();
  }, []);

  const fetchQuotes = async () => {
    setLoading(true);
    try {
      const response = await fetch('https://dummyjson.com/quotes');
      const data = await response.json();
      setQuotes(data.quotes);
      setCurrentQuote(data.quotes[0]); 
    } catch (error) {
      console.error(error);
      Alert.alert('Failed to fetch quotes');
    } finally {
      setLoading(false);
    }
  };

  const showRandomQuote = () => {
    if (quotes.length === 0) return;

  
    const randomIndex = Math.floor(Math.random() * quotes.length);
    setCurrentQuote(quotes[randomIndex]);

    
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    setBgColor(randomColor);

    setModalVisible(true);
  };

  const closeModal = () => {
    setModalVisible(false);
  };

  return (
    <View style={[styles.container, { backgroundColor: bgColor }]}>
      {loading ? (
        <ActivityIndicator size="large" color="blue" />
      ) : (
        <Button title="Show Random Quote" onPress={showRandomQuote} />
      )}

      <Modal visible={modalVisible} transparent animationType="slide">
        <View style={styles.modalContainer}>
          <View style={styles.modalBox}>
            {currentQuote && (
              <>
                <Text style={styles.quoteText}>"{currentQuote.quote}"</Text>
                <Text style={styles.author}>- {currentQuote.author}</Text>
              </>
            )}
            <Button title="Close" onPress={closeModal} />
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default QuotesApp;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalBox: {
    width: 300,
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 10,
  },
  quoteText: {
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
  },
  author: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 15,
  },
});