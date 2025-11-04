// CreateDeckScreen.js
// React Native screen for creating a new deck with cards

import React, { useState } from 'react';
import {
View,
Text,
TextInput,
TouchableOpacity,
ScrollView,
Image,
StyleSheet,
Alert,
Dimensions,
KeyboardAvoidingView,
Platform,
ActivityIndicator
} from 'react-native';

// Firebase imports
// Install: npm install @react-native-firebase/app @react-native-firebase/firestore @react-native-firebase/storage
import firestore from '@react-native-firebase/firestore';
import storage from '@react-native-firebase/storage';

const { width } = Dimensions.get('window');

const CreateDeckScreen = ({ navigation, route }) => {
// State management
const [deckName, setDeckName] = useState('');
const [target, setTarget] = useState('');
const [definition, setDefinition] = useState('');
const [imagePrompt, setImagePrompt] = useState('');
const [caption, setCaption] = useState('');
const [generatedImageUrl, setGeneratedImageUrl] = useState('');
const [originalPrompt, setOriginalPrompt] = useState('');
const [isGenerating, setIsGenerating] = useState(false);
const [cardsAdded, setCardsAdded] = useState(0);
const [showNudge, setShowNudge] = useState(false);
const [showSuccess, setShowSuccess] = useState(false);
const [imagesRemaining, setImagesRemaining] = useState(247);
const [cards, setCards] = useState([]);

// Generate image using AI API
const generateImage = async () => {
if (!imagePrompt.trim()) {
Alert.alert('Error', 'Please enter an image prompt');
return;
}

setOriginalPrompt(imagePrompt);
setIsGenerating(true);

try {
// TODO: Replace with your actual image generation API
// Example using OpenAI DALL-E or similar:
/*
const response = await fetch('YOUR_IMAGE_API_ENDPOINT', {
method: 'POST',
headers: {
'Content-Type': 'application/json',
'Authorization': `Bearer YOUR_API_KEY`
},
body: JSON.stringify({
prompt: imagePrompt,
size: '512x512',
// Add other parameters as needed
})
});

const data = await response.json();
const imageUrl = data.url || data.data[0].url;
setGeneratedImageUrl(imageUrl);
*/

// Mock implementation for testing
await new Promise(resolve => setTimeout(resolve, 1500));
const mockUrl = `https://picsum.photos/seed/${Date.now()}/500/200`;
setGeneratedImageUrl(mockUrl);

setImagesRemaining(prev => prev - 1);

// TODO: Update user's monthly image count in Firestore
/*
const userRef = firestore().collection('users').doc(userId);
await userRef.update({
imagesGeneratedThisMonth: firestore.FieldValue.increment(1)
});
*/

} catch (error) {
console.error('Image generation error:', error);
Alert.alert('Error', 'Failed to generate image. Please try again.');
} finally {
setIsGenerating(false);
}
};

const keepImage = () => {
// Image is kept, do nothing (or could add feedback)
};

const regenerateImage = () => {
setImagePrompt(originalPrompt);
setGeneratedImageUrl('');
};

const addCardToDeck = async () => {
if (!deckName.trim() || !target.trim() || !definition.trim()) {
Alert.alert('Error', 'Please fill in all required fields (Deck Name, Target, Definition)');
return;
}

try {
const cardData = {
target,
definition,
imageUrl: generatedImageUrl || null,
caption: caption || null,
createdAt: new Date()
};

// Add to local cards array
setCards(prev => [...prev, cardData]);

setCardsAdded(prev => prev + 1);
setShowSuccess(true);
setTimeout(() => setShowSuccess(false), 2000);

// Clear fields except deck name
setTarget('');
setDefinition('');
setImagePrompt('');
setCaption('');
setGeneratedImageUrl('');
setOriginalPrompt('');

// Show nudge at 15 cards
if (cardsAdded + 1 === 15) {
setShowNudge(true);
}

} catch (error) {
console.error('Add card error:', error);
Alert.alert('Error', 'Failed to add card. Please try again.');
}
};

const saveDeck = async () => {
if (cards.length === 0) {
Alert.alert('Error', 'Please add at least one card before saving');
return;
}

if (!deckName.trim()) {
Alert.alert('Error', 'Please enter a deck name');
return;
}

try {
// TODO: Get current user ID from your auth system
const userId = 'CURRENT_USER_ID'; // Replace with actual user ID

// Create deck document
const deckRef = await firestore()
.collection('decks')
.add({
name: deckName,
userId: userId,
cardCount: cards.length,
createdAt: firestore.FieldValue.serverTimestamp(),
updatedAt: firestore.FieldValue.serverTimestamp()
});

// Add all cards to the deck
const batch = firestore().batch();
cards.forEach(card => {
const cardRef = firestore()
.collection('decks')
.doc(deckRef.id)
.collection('cards')
.doc();

batch.set(cardRef, {
...card,
createdAt: firestore.FieldValue.serverTimestamp()
});
});

await batch.commit();

Alert.alert(
'Success',
`Deck "${deckName}" saved with ${cards.length} cards!`,
[
{
text: 'OK',
onPress: () => navigation.goBack()
}
]
);

} catch (error) {
console.error('Save deck error:', error);
Alert.alert('Error', 'Failed to save deck. Please try again.');
}
};

const startNewDeck = () => {
Alert.alert(
'Start New Deck',
'Current deck will be saved. Continue?',
[
{ text: 'Cancel', style: 'cancel' },
{
text: 'Save & Start New',
onPress: async () => {
await saveDeck();
// Reset form
setDeckName('');
setTarget('');
setDefinition('');
setImagePrompt('');
setCaption('');
setGeneratedImageUrl('');
setOriginalPrompt('');
setCardsAdded(0);
setCards([]);
setShowNudge(false);
}
}
]
);
};

return (
<KeyboardAvoidingView
behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
style={styles.container}
>
<ScrollView
style={styles.scrollView}
contentContainerStyle={styles.scrollContent}
keyboardShouldPersistTaps="handled"
showsVerticalScrollIndicator={false}
>
{/* Deck Name */}
<View style={styles.inputGroup}>
<Text style={styles.label}>Deck Name *</Text>
<TextInput
style={styles.underlineInput}
value={deckName}
onChangeText={setDeckName}
placeholder="e.g., Spanish Food Vocabulary"
placeholderTextColor="#a3a3a3"
/>
</View>

{/* Target */}
<View style={styles.inputGroup}>
<Text style={styles.label}>Target *</Text>
<TextInput
style={styles.underlineInput}
value={target}
onChangeText={setTarget}
placeholder="Word or phrase in new language"
placeholderTextColor="#a3a3a3"
/>
</View>

{/* Definition */}
<View style={styles.inputGroup}>
<Text style={styles.label}>Definition *</Text>
<TextInput
style={styles.underlineInput}
value={definition}
onChangeText={setDefinition}
placeholder="Translation in your native language"
placeholderTextColor="#a3a3a3"
/>
</View>

{/* Image Prompt */}
<View style={styles.inputGroup}>
<View style={styles.labelRow}>
<Text style={styles.label}>Image Prompt</Text>
<Text style={styles.imagesRemaining}>
{imagesRemaining} images remaining this month
</Text>
</View>

<View style={[
styles.contentBox,
generatedImageUrl && styles.contentBoxWithImage
]}>
{!generatedImageUrl ? (
<TextInput
style={styles.textArea}
value={imagePrompt}
onChangeText={setImagePrompt}
placeholder="Describe the image you want to generate (e.g., 'a red apple on a wooden table')"
placeholderTextColor="#9a9a9a"
multiline
textAlignVertical="top"
/>
) : (
<>
<Image
source={{ uri: generatedImageUrl }}
style={styles.generatedImage}
resizeMode="cover"
/>
<View style={styles.imageActions}>
<TouchableOpacity onPress={keepImage}>
<Text style={styles.textLink}>Keep this image</Text>
</TouchableOpacity>
<TouchableOpacity onPress={regenerateImage}>
<Text style={styles.textLink}>Regenerate</Text>
</TouchableOpacity>
</View>
</>
)}
</View>

{!generatedImageUrl && (
<TouchableOpacity
style={[
styles.secondaryButton,
isGenerating && styles.buttonDisabled
]}
onPress={generateImage}
disabled={isGenerating}
>
{isGenerating ? (
<ActivityIndicator color="#6B4423" />
) : (
<Text style={styles.secondaryButtonText}>Generate Image</Text>
)}
</TouchableOpacity>
)}
</View>

{/* Caption */}
<View style={styles.inputGroup}>
<Text style={styles.label}>Caption</Text>
<View style={styles.captionBox}>
<TextInput
style={styles.captionInput}
value={caption}
onChangeText={setCaption}
placeholder="Add a caption for your image"
placeholderTextColor="#9a9a9a"
multiline
numberOfLines={2}
/>
</View>
</View>

{/* Add Card Button */}
<TouchableOpacity
style={styles.primaryButton}
onPress={addCardToDeck}
>
<Text style={styles.primaryButtonText}>Add Card to Deck</Text>
</TouchableOpacity>

{/* Success Message */}
{showSuccess && (
<View style={styles.successMessage}>
<Text style={styles.successText}>Card added successfully! ✓</Text>
</View>
)}

{/* 15 Card Nudge */}
{showNudge && (
<View style={styles.cardNudge}>
<TouchableOpacity
style={styles.closeNudge}
onPress={() => setShowNudge(false)}
>
<Text style={styles.closeNudgeText}>×</Text>
</TouchableOpacity>
<Text style={styles.nudgeText}>
💡 Tip: 15+ cards can be hard to remember in one session. Consider starting a new deck?
</Text>
<View style={styles.nudgeActions}>
<TouchableOpacity
style={styles.secondaryButtonSmall}
onPress={startNewDeck}
>
<Text style={styles.secondaryButtonText}>Start New Deck</Text>
</TouchableOpacity>
<TouchableOpacity onPress={() => setShowNudge(false)}>
<Text style={styles.textLink}>Keep Going</Text>
</TouchableOpacity>
</View>
</View>
)}

{/* Save Section */}
<View style={styles.saveSection}>
<TouchableOpacity
style={styles.primaryButton}
onPress={saveDeck}
>
<Text style={styles.primaryButtonText}>Save & Finish Deck</Text>
</TouchableOpacity>
</View>

{/* Cat Logo Space */}
<View style={styles.catSpace}>
<Text style={styles.catText}>🐱 VocabCat</Text>
</View>
</ScrollView>
</KeyboardAvoidingView>
);
};

const styles = StyleSheet.create({
container: {
flex: 1,
backgroundColor: '#F0F8FF',
},
scrollView: {
flex: 1,
},
scrollContent: {
padding: 20,
paddingBottom: 40,
},
inputGroup: {
marginBottom: 32,
},
label: {
fontSize: 14,
fontWeight: '500',
marginBottom: 8,
color: '#6B4423',
},
labelRow: {
flexDirection: 'row',
justifyContent: 'space-between',
alignItems: 'center',
marginBottom: 8,
flexWrap: 'wrap',
},
imagesRemaining: {
fontSize: 12,
color: '#6B4423',
opacity: 0.7,
},
underlineInput: {
borderBottomWidth: 2,
borderBottomColor: '#6B4423',
paddingVertical: 8,
fontSize: 16,
color: '#6B4423',
},
contentBox: {
backgroundColor: '#F4F0E8',
borderRadius: 8,
padding: 20,
minHeight: 200,
},
contentBoxWithImage: {
padding: 0,
paddingBottom: 50,
},
textArea: {
flex: 1,
fontSize: 15,
color: '#6B4423',
textAlignVertical: 'top',
minHeight: 160,
},
generatedImage: {
width: '100%',
height: 200,
borderTopLeftRadius: 8,
borderTopRightRadius: 8,
},
imageActions: {
position: 'absolute',
bottom: 15,
left: 0,
right: 0,
flexDirection: 'row',
justifyContent: 'center',
alignItems: 'center',
gap: 16,
},
textLink: {
color: '#6B4423',
textDecorationLine: 'underline',
fontSize: 14,
paddingHorizontal: 8,
},
captionBox: {
backgroundColor: '#F4F0E8',
borderRadius: 8,
padding: 12,
minHeight: 60,
},
captionInput: {
fontSize: 15,
color: '#6B4423',
minHeight: 40,
},
primaryButton: {
backgroundColor: '#6B4423',
borderRadius: 8,
paddingVertical: 14,
paddingHorizontal: 28,
alignItems: 'center',
width: '100%',
},
primaryButtonText: {
color: '#F4F0E8',
fontSize: 16,
fontWeight: '600',
},
secondaryButton: {
backgroundColor: 'transparent',
borderWidth: 2,
borderColor: '#6B4423',
borderRadius: 8,
paddingVertical: 10,
paddingHorizontal: 20,
alignItems: 'center',
alignSelf: 'flex-start',
marginTop: 12,
minWidth: 120,
},
secondaryButtonSmall: {
backgroundColor: 'transparent',
borderWidth: 2,
borderColor: '#6B4423',
borderRadius: 8,
paddingVertical: 8,
paddingHorizontal: 16,
alignItems: 'center',
},
secondaryButtonText: {
color: '#6B4423',
fontSize: 14,
fontWeight: '600',
},
buttonDisabled: {
opacity: 0.5,
},
successMessage: {
backgroundColor: '#E8F5E9',
borderLeftWidth: 4,
borderLeftColor: '#4CAF50',
padding: 12,
borderRadius: 4,
marginVertical: 16,
},
successText: {
color: '#6B4423',
fontSize: 14,
},
cardNudge: {
backgroundColor: '#FFF9E6',
borderLeftWidth: 4,
borderLeftColor: '#C9A992',
padding: 16,
marginVertical: 24,
borderRadius: 4,
position: 'relative',
},
closeNudge: {
position: 'absolute',
top: 8,
right: 8,
padding: 4,
zIndex: 1,
},
closeNudgeText: {
color: '#6B4423',
fontSize: 24,
lineHeight: 24,
},
nudgeText: {
fontSize: 14,
marginBottom: 12,
lineHeight: 20,
color: '#6B4423',
paddingRight: 24,
},
nudgeActions: {
flexDirection: 'row',
gap: 12,
alignItems: 'center',
flexWrap: 'wrap',
},
saveSection: {
marginTop: 40,
paddingTop: 20,
borderTopWidth: 1,
borderTopColor: 'rgba(107, 68, 35, 0.2)',
},
catSpace: {
alignItems: 'center',
marginTop: 60,
padding: 20,
opacity: 0.4,
},
catText: {
fontSize: 12,
color: '#6B4423',
},
});

export default CreateDeckScreen;

// ============================================
// FIREBASE SETUP INSTRUCTIONS
// ============================================

/*

Install Firebase packages:
npm install @react-native-firebase/app
npm install @react-native-firebase/firestore
npm install @react-native-firebase/storage
npm install @react-native-firebase/auth (for user authentication)

Follow React Native Firebase setup for iOS and Android:
https://rnfirebase.io/

Initialize Firebase in your App.js or root file (if not already done)

Firestore structure suggestion:

/decks/{deckId}

name: string
userId: string
cardCount: number
createdAt: timestamp
updatedAt: timestamp
/cards/{cardId}
- target: string
- definition: string
- imageUrl: string | null
- caption: string | null
- createdAt: timestamp

/users/{userId}

imagesGeneratedThisMonth: number
monthlyResetDate: timestamp
imagesLimit: number (default 300)
TODO items to complete:

Replace 'CURRENT_USER_ID' with actual user ID from auth
Implement actual image generation API (OpenAI DALL-E, Stability AI, etc.)
Set up Firebase security rules
Implement user image limit tracking and reset logic
Add error handling for network issues
Consider adding offline support with Firestore persistence
Image Generation API options:

OpenAI DALL-E: https://platform.openai.com/docs/guides/images
Stability AI: https://platform.stability.ai/
Midjourney (if available via API)
Remember to secure your API keys using environment variables or React Native Config

*/

