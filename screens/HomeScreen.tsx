import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  Modal,
  TouchableOpacity,
  SafeAreaView,
  Dimensions,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const SCREEN_WIDTH = Dimensions.get('window').width;
const SCREEN_HEIGHT = Dimensions.get('window').height;

// Color palette
const COLORS = {
  background: '#F5F5F5',
  white: '#FFFFFF',
  green: '#10B981',
  orange: '#F59E0B',
  red: '#EF4444',
  darkGray: '#1F2937',
  lightGray: '#E5E7EB',
  borderGray: '#D1D5DB',
};

// Status based on waste level
const getStatusInfo = (level: number) => {
  if (level < 50) {
    return {
      status: 'Normal',
      color: COLORS.green,
      icon: 'check-circle',
    };
  } else if (level < 80) {
    return {
      status: 'Almost Full',
      color: COLORS.orange,
      icon: 'alert-circle',
    };
  } else {
    return {
      status: 'Full – Action Required',
      color: COLORS.red,
      icon: 'alert-octagon',
    };
  }
};

// Get fill color based on level
const getFillColor = (level: number) => {
  if (level <= 50) {
    return COLORS.green;
  } else if (level <= 80) {
    return COLORS.orange;
  } else {
    return COLORS.red;
  }
};

export default function HomeScreen() {
  const [wasteLevel, setWasteLevel] = useState(0);
  const [showAlert, setShowAlert] = useState(false);
  const [lastAlertTriggered, setLastAlertTriggered] = useState(false);

  // Animated value for smooth fill height transition
  const fillHeightAnim = useRef(new Animated.Value(0)).current;
  const alertTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Simulate waste level updates
  useEffect(() => {
    const interval = setInterval(() => {
      setWasteLevel((prev: number) => {
        const newLevel = prev + Math.random() * 5;
        return Math.min(newLevel, 100);
      });
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  // Animate fill height and handle alerts
  useEffect(() => {
    Animated.timing(fillHeightAnim, {
      toValue: wasteLevel,
      duration: 800,
      useNativeDriver: false,
    }).start();

    // Trigger alert when level >= 90%
    if (wasteLevel >= 90 && !lastAlertTriggered) {
      setShowAlert(true);
      setLastAlertTriggered(true);
      // Reset alert trigger after dismissal
      alertTimeoutRef.current = setTimeout(() => setLastAlertTriggered(false), 5000);
    }

    return () => {
      if (alertTimeoutRef.current) {
        clearTimeout(alertTimeoutRef.current);
      }
    };
  }, [wasteLevel, lastAlertTriggered, fillHeightAnim]);

  const fillHeight = fillHeightAnim.interpolate({
    inputRange: [0, 100],
    outputRange: ['0%', '100%'],
  });

  const statusInfo = getStatusInfo(wasteLevel);
  const fillColor = getFillColor(wasteLevel);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Smart Garbage Bin</Text>
          <MaterialCommunityIcons
            name="trash-can"
            size={28}
            color={COLORS.darkGray}
          />
        </View>

        {/* Main Bin Display */}
        <View style={styles.binContainer}>
          {/* Waste Level Label */}
          <Text style={styles.wasteLevelLabel}>Waste Level</Text>

          {/* Dustbin Visualization */}
          <View style={styles.binVisualization}>
            {/* Outer bin container */}
            <View style={styles.binOuter}>
              {/* Fill indicator (progress bar inside bin) */}
              <Animated.View
                style={[
                  styles.binFill,
                  {
                    height: fillHeight,
                    backgroundColor: fillColor,
                  },
                ]}
              />

              {/* Bin outline/border */}
              <View style={styles.binOutline} />
            </View>
          </View>

          {/* Percentage Display */}
          <Text style={styles.percentageText}>{Math.round(wasteLevel)}%</Text>

          {/* Status Indicator */}
          <View
            style={[
              styles.statusIndicator,
              { borderColor: statusInfo.color },
            ]}
          >
            <MaterialCommunityIcons
              name={statusInfo.icon}
              size={20}
              color={statusInfo.color}
              style={styles.statusIcon}
            />
            <Text style={[styles.statusText, { color: statusInfo.color }]}>
              {statusInfo.status}
            </Text>
          </View>
        </View>

        {/* Additional Info Cards */}
        <View style={styles.infoGrid}>
          <View style={styles.infoCard}>
            <MaterialCommunityIcons
              name="calendar-today"
              size={24}
              color={COLORS.darkGray}
            />
            <Text style={styles.infoLabel}>Last Updated</Text>
            <Text style={styles.infoValue}>Just now</Text>
          </View>

          <View style={styles.infoCard}>
            <MaterialCommunityIcons
              name="bell"
              size={24}
              color={COLORS.darkGray}
            />
            <Text style={styles.infoLabel}>Notifications</Text>
            <Text style={styles.infoValue}>Enabled</Text>
          </View>
        </View>
      </View>

      {/* Alert Modal */}
      <Modal
        visible={showAlert}
        transparent
        animationType="fade"
        onRequestClose={() => setShowAlert(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.alertModal}>
            <View style={styles.alertIconContainer}>
              <MaterialCommunityIcons
                name="alert-octagon"
                size={48}
                color={COLORS.red}
              />
            </View>

            <Text style={styles.alertTitle}>Bin Full</Text>
            <Text style={styles.alertMessage}>
              The garbage bin is full. Immediate action required.
            </Text>

            <TouchableOpacity
              style={styles.alertButton}
              onPress={() => setShowAlert(false)}
            >
              <Text style={styles.alertButtonText}>Acknowledge</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 40,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: COLORS.darkGray,
  },

  // Bin Container
  binContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 30,
  },
  wasteLevelLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.darkGray,
    marginBottom: 16,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },

  // Bin Visualization
  binVisualization: {
    alignItems: 'center',
    marginBottom: 20,
  },
  binOuter: {
    width: 120,
    height: 280,
    borderRadius: 24,
    backgroundColor: COLORS.white,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: COLORS.borderGray,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 8,
    justifyContent: 'flex-end',
  },
  binFill: {
    width: '100%',
    backgroundColor: COLORS.green,
  },
  binOutline: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    borderRadius: 22,
    borderWidth: 2,
    borderColor: COLORS.borderGray,
    pointerEvents: 'none',
  },

  // Percentage Display
  percentageText: {
    fontSize: 56,
    fontWeight: '800',
    color: COLORS.darkGray,
    marginBottom: 24,
  },

  // Status Indicator
  statusIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: COLORS.white,
    borderWidth: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  statusIcon: {
    marginRight: 10,
  },
  statusText: {
    fontSize: 14,
    fontWeight: '600',
  },

  // Info Grid
  infoGrid: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 20,
  },
  infoCard: {
    flex: 1,
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  infoLabel: {
    fontSize: 11,
    color: COLORS.darkGray,
    marginTop: 8,
    fontWeight: '500',
    textTransform: 'uppercase',
    letterSpacing: 0.3,
  },
  infoValue: {
    fontSize: 12,
    color: COLORS.darkGray,
    fontWeight: '700',
    marginTop: 4,
  },

  // Modal
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  alertModal: {
    backgroundColor: COLORS.white,
    borderRadius: 20,
    paddingHorizontal: 24,
    paddingVertical: 32,
    alignItems: 'center',
    width: SCREEN_WIDTH - 40,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.25,
    shadowRadius: 16,
    elevation: 10,
  },
  alertIconContainer: {
    marginBottom: 20,
  },
  alertTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: COLORS.darkGray,
    marginBottom: 12,
  },
  alertMessage: {
    fontSize: 14,
    color: COLORS.darkGray,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 24,
  },
  alertButton: {
    backgroundColor: COLORS.red,
    paddingHorizontal: 32,
    paddingVertical: 12,
    borderRadius: 8,
    minWidth: 140,
  },
  alertButtonText: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
  },
});
