import { View, ScrollView } from 'react-native';
import AsyncStorageExample from "./src/asyncStorage/AsyncStorage";
import First from "./src/Inter/first";
import DummyApi from "./src/api/DummyApi";


const App = () => {
  return (
    <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
      <AsyncStorageExample />
      <First />
      <DummyApi/>
      
    </ScrollView>
  );
};

export default App;
