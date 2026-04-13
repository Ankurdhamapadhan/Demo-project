import GradientText from '@/components/GradientText';
import { BottomTabInset, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import Ionicons from '@expo/vector-icons/Ionicons';
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function Home() {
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

  return (
    <ScrollView
      style={[styles.scrollView, { backgroundColor: theme.background }]}
      contentContainerStyle={[contentPlatformStyle]}
    >
      <View>
        <View
          style={{

            flexDirection: "row",
            justifyContent: "space-between",
            paddingLeft: 30,
            paddingRight: 30,
            paddingTop: 20,
          }}
        >
          <View style={{ flexDirection: "row", justifyContent: "center", alignItems: "center" }}>
            <View style={styles.iconContainer}>
              <Ionicons name="person-outline" size={18.16} color={"#FEBE2F"} />
            </View>
            <View style={{ marginLeft: 8 }}>
              <Text style={{ color: theme.text, fontWeight: "600", fontSize: 16.61, lineHeight: 16.61 }}>Hi, Rahul Kapoor</Text>
              <GradientText text="@rahul_kapoor" styleProps={styles.textStyle} alignItems="flex-start" />
            </View>
          </View>
          <View >
            <LinearGradient
              colors={['#FEBE2F33', '#FEBE2F0D']}
              start={{ x: 0, y: 0 }}
              end={{ x: 20, y: 5 }}
              style={styles.rightContainer}
            >
              <Ionicons name="notifications-outline" size={20} color={"#FEBE2F"} />
              <View style={styles.dot}></View>
            </LinearGradient>
          </View>
        </View>
      </View>
      <View style={{
        paddingLeft: 30,
        paddingRight: 30,
        paddingTop: 20,
      }}>
        <View>
          <LinearGradient
            colors={['#1C1C1ECC', '#1A1A1CBF', "#18181AB2", "#171719A6", "#15151799"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.card}
          >
            <Text style={styles.title}>COMMISSION BALANCE</Text>
            <GradientText text="₹2,450.00" styleProps={styles.amount} alignItems="center" />
            <Text style={styles.subAmount}>5,450 USDT</Text>
            <View style={styles.bottomRow}>
              <View style={{ width: 133 }}>
                <Text style={styles.label}>ONE TIME</Text>
                <Text style={styles.greenAmount}>₹1,29,504</Text>
                <Text style={styles.greenSub}>$1500.00</Text>
              </View>
              <View style={{ width: 133 }}>
                <Text style={styles.label}>RECURRING</Text>
                <Text style={styles.greenAmount}>₹50,616</Text>
                <Text style={styles.greenSub}>$650.80</Text>
              </View>
            </View>
          </LinearGradient>
        </View>
        <View style={{ marginTop: 15 }}>
          <LinearGradient
            colors={['#1C1C1ECC', '#1A1A1CBF', "#18181AB2", "#171719A6", "#15151799"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.card}
          >
            <Text style={styles.title}>LIFETIME EARNINGS</Text>
            <GradientText text="₹4,820.60" styleProps={styles.amount} alignItems="center" />
            <Text style={styles.subAmount}>5450 USDT</Text>
            <View style={[styles.bottomRow, { justifyContent: "space-between" }]}>
              <View >
                <Text style={styles.label}>YESTERDAY</Text>
                <Text style={[styles.greenAmount, { color: "#FFFFFF" }]}>₹3,17,010</Text>
                <Text style={[styles.greenSub, { color: "#00D66A" }]}>$8.48</Text>
              </View>
              <View >
                <Text style={styles.label}>THIS MONTH</Text>
                <Text style={[styles.greenAmount, { color: "#FFFFFF" }]}>₹3,17,010</Text>
                <Text style={[styles.greenSub, { color: "#00D66A" }]}>$380.40</Text>
              </View>
              <View >
                <Text style={styles.label}>LAST MONTH</Text>
                <Text style={[styles.greenAmount, { color: "#FFFFFF" }]}>₹3,17,010</Text>
                <Text style={[styles.greenSub, { color: "#00D66A" }]}>$310.20</Text>
              </View>
            </View>
          </LinearGradient>
        </View>
      </View>
    </ScrollView>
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
  iconContainer: {
    width: 45.67,
    height: 45.67,
    borderRadius: 25344130,
    backgroundColor: "#FEBE2F1A",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
    borderWidth: 1.51,
    borderColor: "#50401C",
  },
  textStyle: {
    fontSize: 12,
    fontWeight: "500",
    lineHeight: 16.61
  },
  rightContainer: {
    width: 39.99,
    height: 39.99,
    borderRadius: 14,
    borderWidth: 0.73,
    borderColor: "#FEBE2F33",
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },
  dot: {
    backgroundColor: "#EF4444",
    width: 7,
    height: 7,
    borderRadius: 25344130,
    position: "absolute",
    top: 7,
    left: 23,
  },
  card: {
    borderWidth: 0.71,
    borderColor: "#FEBE2F33",
    borderRadius: 24,
    padding: 23,
  },
  title: {
    color: '#8A8FA3',
    fontSize: 12,
    letterSpacing: 1,
    textAlign: 'center',
  },

  amount: {
    fontSize: 40,
    fontWeight: '500',
  },

  subAmount: {
    fontSize: 18,
    textAlign: 'center',
    color: '#FFFFFFB2',
    marginTop: 2,
  },

  divider: {
    height: 1,
    backgroundColor: '#2A2A2A',
    marginVertical: 16,
  },

  bottomRow: {
    flexDirection: 'row',
    paddingTop: 10,
  },

  label: {
    color: '#717182',
    fontSize: 10,
    marginBottom: 6,
  },

  greenAmount: {
    color: '#00D66A',
    fontSize: 18,
    fontWeight: '400',
  },

  greenSub: {
    color: '#00D66A99',
    fontSize: 12,
    marginTop: 2,
    fontWeight: "400"
  },

});
