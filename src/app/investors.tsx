import { BottomTabInset, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import Ionicons from '@expo/vector-icons/Ionicons';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useState } from 'react';
import { Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function Investors() {
  const safeAreaInsets = useSafeAreaInsets();
  const insets = {
    ...safeAreaInsets,
    bottom: safeAreaInsets.bottom + BottomTabInset + Spacing.three,
  };
  const theme = useTheme();

  const contentPlatformStyle = Platform.select({
    android: {
      paddingTop: insets.top,
      paddingLeft: insets.left,
      paddingRight: insets.right,
      paddingBottom: insets.bottom,
    },
    web: {
      paddingTop: Spacing.six,
      paddingBottom: Spacing.four,
    },
  });

  const [selected, setSelected] = useState('All');
  const [listData, setListData] = useState([
    {
      id: 1,
      name: "Priya Sharma",
      status: "Active",
      joined: "Joined 15 Mar 2026",
      invested: "$10,000",
      current: "11,800",
      return: "+18%"
    },
    {
      id: 2,
      name: "Amit Kumar",
      status: "Active",
      joined: "Joined 15 Mar 2026",
      invested: "$10,000",
      current: "11,800",
      return: "+18%"
    },
    {
      id: 3,
      name: "Neha Patel",
      status: "Dormant",
      joined: "Joined 15 Mar 2026",
      invested: "$10,000",
      current: "11,800",
      return: "+18%"
    },
    {
      id: 4,
      name: "Vikram Gupta",
      status: "KYC Pending",
      joined: "Joined 15 Mar 2026",
      invested: "$10,000",
      current: "11,800",
      return: "+18%"
    },
  ]);

  const tabs = ['All', 'Active (13)', 'Dormant (11)'];

  return (
    <ScrollView
      style={[styles.scrollView, { backgroundColor: theme.background }]}
      contentInset={insets}
      contentContainerStyle={[contentPlatformStyle]} >
      <View style={{
        paddingLeft: 30,
        paddingRight: 30,
        paddingTop: 20,
      }}>
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <LinearGradient
            colors={['#FEBE2F33', '#FEBE2F0D']}
            start={{ x: 0, y: 0 }}
            end={{ x: 20, y: 5 }}
            style={styles.arrowContainer}
          >
            <MaterialIcons name="arrow-back-ios" width={5} height={10} color="#FEBE2F" />
          </LinearGradient>
          <Text style={{ color: theme.text, marginLeft: 10, fontWeight: "500", fontSize: 24 }}>My Investors</Text>
        </View>
        <View
          style={{
            height: 1,
            backgroundColor: '#FFFFFF0D',
            marginVertical: 10,
          }}
        />
        <View style={{ paddingTop: 10 }}>
          <View style={{ position: "relative" }}>
            <Ionicons name="search" size={18} color="#FFFFFF66" style={{ position: "absolute", top: 15, left: 10 }} />
            <TextInput
              placeholder="Search Transactions"
              placeholderTextColor="#FFFFFF66"
              style={styles.searchBox}
            />
          </View>
        </View>
        <View style={{ flexDirection: "row", justifyContent: "center", marginTop: 20 }}>
          {tabs.map((item) => {
            const isActive = selected === item;

            return (
              <Pressable key={item} onPress={() => setSelected(item)}
              >
                <LinearGradient
                  colors={isActive
                    ? ['#FEBE2F33', '#FEBE2F14']
                    : ['#FFFFFF14', '#FFFFFF14']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 0, y: 1 }}
                  style={isActive ? styles.smallCard : styles.inactiveCard}
                ><Text style={isActive ? styles.cardText : styles.inactiveCardText}>{item}</Text></LinearGradient>
              </Pressable>
            );
          })}

        </View>
        <View>
          {listData.map((item) => {
            return (
              <View key={item.id} style={{ marginTop: 20 }}>
                <LinearGradient
                  colors={
                    ['#1C1C1ECC', '#1A1A1CBF', "#18181AB2", "#171719A6", "#15151799"]
                  }
                  start={{ x: 0, y: 0 }}
                  end={{ x: 0, y: 1 }}
                  style={styles.cardDataContainer}
                >
                  <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
                    <View>
                      <Text style={{ color: "#FFFFFF", fontWeight: "500", fontSize: 18, lineHeight: 24 }}>{item.name}</Text>
                      <Text style={{ color: "#FFFFFF80", fontWeight: "400", fontSize: 12, lineHeight: 16 }}>{item.joined}</Text>
                    </View>
                    <View style={item.status === "Active" ? styles.activeButton : item.status === "KYC Pending" ? styles.pendingButton : styles.dormantButton}>
                      <Text style={{ color: item.status === "Active" ? "#00D66A" : item.status === "KYC Pending" ? "#FEBE2F" : "#FF3B30", fontWeight: "500", fontSize: 12 }}>{item.status}</Text>
                    </View>
                  </View>
                  <View style={{ flexDirection: "row", justifyContent: "space-between", marginTop: 20 }}>
                    <View>
                      <Text style={styles.cardDataText}>Invested</Text>
                      <Text style={styles.cardDatavalue}>{item.invested}</Text>
                    </View>
                    <View>
                      <Text style={styles.cardDataText}>Current</Text>
                      <Text style={[styles.cardDatavalue, { color: "#00D66A" }]}>${item.current}</Text>
                    </View>
                    <View>
                      <Text style={styles.cardDataText}>Return</Text>
                      <Text style={[styles.cardDatavalue, { color: "#00D66A" }]}>{item.return}</Text>
                    </View>
                  </View>
                </LinearGradient>
              </View>
            )
          })}
        </View>
      </View >
    </ScrollView >
  );
}

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
  },
  contentContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  arrowContainer: {
    width: 30,
    height: 30,
    borderRadius: 10,
    borderWidth: 0.73,
    borderColor: "#FEBE2F33",
    alignItems: "center",
    justifyContent: "center",
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: "#FFFFFF1A",
    borderRadius: 14,
    height: 48,
    paddingLeft: 35,
  },
  smallCard: {
    height: 35.77,
    borderRadius: 10.69,
    borderWidth: 1.09,
    borderColor: "#FEBE2F66",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 15,
    marginLeft: 7,
    marginRight: 7
  },
  cardText: {
    fontWeight: 500,
    fontSize: 11.46,
    color: "#FFFFFF"
  },
  inactiveCard: {
    height: 35.77,
    borderRadius: 10.69,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 15,
    marginLeft: 7,
    marginRight: 7
  },
  inactiveCardText: {
    fontWeight: 500,
    fontSize: 11.46,
    color: "#FFFFFF99"
  },
  cardDataContainer: {
    borderWidth: 0.71,
    borderColor: "#FFFFFF1A",
    borderRadius: 16,
    padding: 20
  },
  activeButton: {
    height: 33.4,
    borderWidth: 0.71,
    borderColor: "#00D66A4D",
    borderRadius: 23903200,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 15,
    backgroundColor: "#00D66A26"
  },
  pendingButton: {
    height: 33.4,
    borderWidth: 0.71,
    borderColor: "#FEBE2F4D",
    borderRadius: 23903200,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 15,
    backgroundColor: "#FEBE2F26"
  },
  dormantButton: {
    height: 33.4,
    borderWidth: 0.71,
    borderColor: "#FF3B3030",
    borderRadius: 23903200,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 15,
    backgroundColor: "#FF3B3015"
  },
  cardDataText: {
    color: "#FFFFFF66",
    fontWeight: "400",
    fontSize: 11
  },
  cardDatavalue: {
    color: "#FFFFFF",
    fontWeight: "500",
    fontSize: 16
  }
});
