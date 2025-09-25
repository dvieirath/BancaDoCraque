import React from 'react';
import {
  View,
  StyleSheet,
  Dimensions,
  Text,
  ImageBackground,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const { width, height } = Dimensions.get('window');

const BackgroundPattern = ({ children, showHeader = true, showBanner = true }) => {
  return (
    <View style={styles.container}>
      {showBanner && (
        <View style={styles.headerSection}>
          <ImageBackground
            source={require('../assets/Gerais/Capture.png')}
            style={styles.gradientHeader}
            resizeMode="cover"
          >
            <View style={styles.overlay} />
            
            <View style={styles.titleContainer}>
              <Text style={styles.title}></Text>
              <Text style={styles.titleHighlight}></Text>
            </View>
          </ImageBackground>
        </View>
      )}

      <View style={[styles.contentSection, !showBanner && styles.contentSectionFullHeight]}>
        <View style={[styles.contentBackground, !showBanner && styles.contentBackgroundNoRadius]}>
          {children}
        </View>
      </View>

      <View style={styles.decorativeElements}>
        <View style={[styles.decorativeLine, styles.line1]} />
        <View style={[styles.decorativeLine, styles.line2]} />
        <View style={[styles.decorativeLine, styles.line3]} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F2E8',
  },
  headerSection: {
    height: height * 0.18,
    width: '100%',
  },
  gradientHeader: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    overflow: 'hidden',
  },
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.15)',
  },
  titleContainer: {
    alignItems: 'center',
    zIndex: 10,
  },
  title: {
    fontSize: 28,
    fontWeight: '900',
    color: '#FFFFFF',
    letterSpacing: 3,
    textShadowColor: 'rgba(0, 0, 0, 0.9)',
    textShadowOffset: { width: 3, height: 3 },
    textShadowRadius: 6,
  },
  titleHighlight: {
    fontSize: 32,
    fontWeight: '900',
    color: '#FFD700',
    letterSpacing: 4,
    marginTop: -3,
    textShadowColor: 'rgba(0, 0, 0, 0.9)',
    textShadowOffset: { width: 3, height: 3 },
    textShadowRadius: 8,
  },
  contentSection: {
    flex: 1,
    marginTop: -20,
  },
  contentSectionFullHeight: {
    marginTop: 0,
  },
  contentBackground: {
    flex: 1,
    backgroundColor: '#F7F4E9',
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    paddingTop: 20,
    marginHorizontal: 5,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  contentBackgroundNoRadius: {
    borderTopLeftRadius: 0,
    borderTopRightRadius: 0,
    marginHorizontal: 0,
    paddingTop: 0,
    elevation: 0,
    shadowOpacity: 0,
  },
  decorativeElements: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    pointerEvents: 'none',
  },
  decorativeLine: {
    position: 'absolute',
    backgroundColor: 'rgba(139, 0, 0, 0.15)',
    borderRadius: 2,
  },
  line1: {
    width: 100,
    height: 4,
    top: height * 0.35,
    left: 20,
    transform: [{ rotate: '15deg' }],
  },
  line2: {
    width: 60,
    height: 3,
    top: height * 0.45,
    right: 30,
    transform: [{ rotate: '-20deg' }],
  },
  line3: {
    width: 80,
    height: 3,
    bottom: height * 0.25,
    left: 40,
    transform: [{ rotate: '10deg' }],
  },
});

export default BackgroundPattern;
