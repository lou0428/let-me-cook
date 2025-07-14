import { GlobalContext } from "@/context/global";
import { useContext, useEffect, useState } from "react";
import { Button, Text, View, TouchableOpacity, StyleSheet } from "react-native";
import GlobalColours from "../styles/colours";
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { useNavigation } from '@react-navigation/native';

/**
 * Page the user is directed to when they finish scanning so they can manually adjust the
 * ingredients and choose whether to update or replace.
 */
export default function ScanResult() {
  const navigation = useNavigation();

  const { scanningResult } = useContext(GlobalContext);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    scanningResult
      ?.then((result) => {
        setLoading(false);
        console.log(result);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  return (
    <View style={styles.container}>
       <TouchableOpacity onPress={() => navigation.goBack()}>
          <MaterialIcons 
              name="arrow-back-ios-new" 
              size={30} 
              color={GlobalColours.darkGreen} 
              style={styles.backButton} 
          />
      </TouchableOpacity>

      <View style={styles.header}>
          <Text style={styles.headingText}>Adjust Scan Results</Text>
      </View>
      

      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.optionButton}>
          <Text style={styles.optionText}>Replace</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.optionButton}>
          <Text style={styles.optionText}>Update</Text>
        </TouchableOpacity>
      </View>
      
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15, 
    backgroundColor: GlobalColours.lightGreen,
    width: '95%',
    alignSelf: 'center',
    borderRadius: 18,
  },
  header: {
    width: '90%',
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 10,
    justifyContent: 'center',
  },
  headingText: {
    textAlign: 'center',
    fontSize: 30,
    color: GlobalColours.darkGreen,
  },
  backButton: {
    position: 'absolute',
    left: 15,
    top: 18,
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: 20,
    marginTop: 10,
  },
  optionText: {
    color: GlobalColours.white,
    fontWeight: 'bold',
    fontSize: 18,
  },
  optionButton: {
    flex: 1,
    backgroundColor: GlobalColours.darkGreen,
    padding: 12,
    borderRadius: 100,
    alignItems: 'center',
  },
})

