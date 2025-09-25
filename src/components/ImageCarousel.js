import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  Dimensions,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { colors } from '../styles/colors';

const { width: screenWidth } = Dimensions.get('window');

const ImageCarousel = ({ 
  images, 
  style, 
  imageStyle, 
  height = screenWidth * 0.8,
  showIndicators = true,
  autoPlay = false,
  autoPlayInterval = 3000,
  onImagePress = null
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollViewRef = useRef(null);

  const goToImage = (index) => {
    if (scrollViewRef.current) {
      scrollViewRef.current.scrollTo({
        x: index * screenWidth,
        animated: true,
      });
      setCurrentIndex(index);
    }
  };

  const onMomentumScrollEnd = (event) => {
    const contentOffsetX = event.nativeEvent.contentOffset.x;
    const index = Math.round(contentOffsetX / screenWidth);
    setCurrentIndex(index);
  };

  React.useEffect(() => {
    if (autoPlay && images.length > 1) {
      const interval = setInterval(() => {
        const nextIndex = (currentIndex + 1) % images.length;
        goToImage(nextIndex);
      }, autoPlayInterval);

      return () => clearInterval(interval);
    }
  }, [autoPlay, currentIndex, images.length, autoPlayInterval]);

  const handleImagePress = (index) => {
    if (onImagePress) {
      onImagePress(images[index], index);
    }
  };

  if (!images || images.length === 0) {
    return null;
  }

  return (
    <View style={[styles.container, style, { height }]}>
      <ScrollView
        ref={scrollViewRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={onMomentumScrollEnd}
        decelerationRate="fast"
        contentContainerStyle={styles.scrollContent}
      >
        {images.map((image, index) => (
          <TouchableOpacity
            key={index}
            activeOpacity={0.9}
            onPress={() => handleImagePress(index)}
            style={[styles.imageContainer, { width: screenWidth }]}
          >
            <Image
              source={image}
              style={[styles.image, imageStyle]}
              resizeMode="cover"
            />
          </TouchableOpacity>
        ))}
      </ScrollView>

      {showIndicators && images.length > 1 && (
        <View style={styles.indicatorsContainer}>
          {images.map((_, index) => (
            <TouchableOpacity
              key={index}
              style={[
                styles.indicator,
                currentIndex === index && styles.activeIndicator,
              ]}
              onPress={() => goToImage(index)}
            />
          ))}
        </View>
      )}

      {images.length > 1 && (
        <>
          {currentIndex > 0 && (
            <TouchableOpacity
              style={[styles.navButton, styles.leftButton]}
              onPress={() => goToImage(currentIndex - 1)}
            >
              <View style={styles.arrow}>
                <View style={[styles.arrowLine, styles.arrowLeft]} />
              </View>
            </TouchableOpacity>
          )}

          {currentIndex < images.length - 1 && (
            <TouchableOpacity
              style={[styles.navButton, styles.rightButton]}
              onPress={() => goToImage(currentIndex + 1)}
            >
              <View style={styles.arrow}>
                <View style={[styles.arrowLine, styles.arrowRight]} />
              </View>
            </TouchableOpacity>
          )}
        </>
      )}

      {images.length > 1 && (
        <View style={styles.positionBadge}>
          <Text style={styles.positionText}>
            {currentIndex + 1} / {images.length}
          </Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    backgroundColor: '#FFFFFF',
  },
  scrollContent: {
    alignItems: 'center',
  },
  imageContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  indicatorsContainer: {
    position: 'absolute',
    bottom: 20,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  indicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
    marginHorizontal: 4,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  activeIndicator: {
    backgroundColor: colors.primary || '#222838',
    borderColor: colors.primary || '#222838',
    transform: [{ scale: 1.2 }],
  },
  navButton: {
    position: 'absolute',
    top: '50%',
    width: 40,
    height: 40,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: -20,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  leftButton: {
    left: 15,
  },
  rightButton: {
    right: 15,
  },
  arrow: {
    width: 12,
    height: 12,
    position: 'relative',
  },
  arrowLine: {
    position: 'absolute',
    width: 8,
    height: 2,
    backgroundColor: colors.primary || '#222838',
  },
  arrowLeft: {
    transform: [
      { rotate: '45deg' },
      { translateX: 2 },
      { translateY: -1 },
    ],
  },
  arrowRight: {
    transform: [
      { rotate: '-45deg' },
      { translateX: -2 },
      { translateY: -1 },
    ],
  },
  positionBadge: {
    position: 'absolute',
    top: 15,
    right: 15,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  positionText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
});

export default ImageCarousel;
