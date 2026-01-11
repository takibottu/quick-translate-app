import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { useState } from 'react';
import { SafeAreaView, SafeAreaProvider } from 'react-native-safe-area-context';
import * as Clipboard from 'expo-clipboard';


// 翻訳API
async function translateText(text: string, fromLang: string, toLang: string): Promise<string> {
    if (!text.trim()) return '';

    const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${fromLang}|${toLang}`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        if (data.responseStatus === 200) {
            return data.responseData.translatedText;
        } else {
            throw new Error(data.responseDetails || '翻訳に失敗しました');
        }
    } catch (error: any) {
        throw error;
    }
}

// 言語検出
function detectLanguage(text: string): string {
    if (!text.trim()) return 'en';

    const japanesePattern = /[\u3040-\u309F\u30A0-\u30FF\u4E00-\u9FAF]/;
    if (japanesePattern.test(text)) {
        return 'ja';
    }

    const chinesePattern = /[\u4E00-\u9FAF]/;
    const hasHiragana = /[\u3040-\u309F]/.test(text);
    const hasKatakana = /[\u30A0-\u30FF]/.test(text);
    if (chinesePattern.test(text) && !hasHiragana && !hasKatakana) {
        return 'zh-CN';
    }

    const koreanPattern = /[\uAC00-\uD7AF\u1100-\u11FF]/;
    if (koreanPattern.test(text)) {
        return 'ko';
    }

    return 'en';
}

function getLanguageName(code: string): string {
    const languages: { [key: string]: string } = {
        en: '英語',
        'zh-CN': '中国語',
        ko: '韓国語',
        ja: '日本語',
    };
    return languages[code] || code;
}

export default function App() {
    const [sourceText, setSourceText] = useState('');
    const [translationResult, setTranslationResult] = useState('');
    const [replyText, setReplyText] = useState('');
    const [replyResult, setReplyResult] = useState('');
    const [detectedLang, setDetectedLang] = useState('en');
    const [isLoading, setIsLoading] = useState(false);

    // クリップボードから貼り付けて翻訳
    const pasteAndTranslate = async () => {
        try {
            const text = await Clipboard.getStringAsync();
            if (text) {
                setSourceText(text);
                await translateToJapanese(text);
            } else {
                Alert.alert('エラー', 'クリップボードにテキストがありません');
            }
        } catch (error) {
            Alert.alert('エラー', '貼り付けに失敗しました');
        }
    };

    // 外国語 → 日本語翻訳
    const translateToJapanese = async (text?: string) => {
        const textToTranslate = text || sourceText;
        if (!textToTranslate.trim()) return;

        setIsLoading(true);
        try {
            const lang = detectLanguage(textToTranslate);
            setDetectedLang(lang);

            if (lang === 'ja') {
                setTranslationResult(textToTranslate);
                return;
            }

            const translated = await translateText(textToTranslate, lang, 'ja');
            setTranslationResult(translated);
        } catch (error: any) {
            Alert.alert('エラー', error.message);
        } finally {
            setIsLoading(false);
        }
    };

    // 日本語 → 指定言語翻訳
    const translateReplyTo = async (targetLang: string) => {
        if (!replyText.trim()) {
            Alert.alert('エラー', '返信テキストを入力してください');
            return;
        }

        setIsLoading(true);
        try {
            const translated = await translateText(replyText, 'ja', targetLang);
            setReplyResult(translated);

            // クリップボードにコピー
            await Clipboard.setStringAsync(translated);
            const langName = targetLang === 'en' ? '英語' : '中国語';
            Alert.alert('完了', `${langName}に翻訳してコピーしました！`);
        } catch (error: any) {
            Alert.alert('エラー', error.message);
        } finally {
            setIsLoading(false);
        }
    };

    // 翻訳結果をコピー
    const copyTranslation = async () => {
        if (translationResult) {
            await Clipboard.setStringAsync(translationResult);
            Alert.alert('完了', 'コピーしました！');
        }
    };

    // 返信結果をコピー
    const copyReply = async () => {
        if (replyResult) {
            await Clipboard.setStringAsync(replyResult);
            Alert.alert('完了', 'コピーしました！');
        }
    };

    return (
        <SafeAreaProvider>
            <SafeAreaView style={styles.container}>
                <StatusBar style="light" />

                <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
                    {/* ヘッダー */}
                    <Text style={styles.header}>🌐 Quick Translate</Text>

                    {/* 貼り付けて翻訳ボタン */}
                    <TouchableOpacity style={styles.pasteBtn} onPress={pasteAndTranslate} disabled={isLoading}>
                        <Text style={styles.pasteBtnText}>📋 貼り付けて翻訳</Text>
                    </TouchableOpacity>

                    {/* 入力エリア */}
                    <View style={styles.section}>
                        <Text style={styles.sectionLabel}>翻訳したいテキスト</Text>
                        <TextInput
                            style={styles.textInput}
                            placeholder="テキストを入力..."
                            placeholderTextColor="#666"
                            multiline
                            value={sourceText}
                            onChangeText={setSourceText}
                            onBlur={() => translateToJapanese()}
                        />
                        <Text style={styles.langInfo}>言語: {getLanguageName(detectedLang)}</Text>
                    </View>

                    {/* 翻訳結果 */}
                    <View style={styles.section}>
                        <View style={styles.sectionHeader}>
                            <Text style={styles.sectionLabel}>日本語訳</Text>
                            <TouchableOpacity style={styles.copyBtn} onPress={copyTranslation}>
                                <Text style={styles.copyBtnText}>📑 コピー</Text>
                            </TouchableOpacity>
                        </View>
                        <View style={styles.resultBox}>
                            <Text style={styles.resultText}>
                                {translationResult || '翻訳結果がここに表示されます'}
                            </Text>
                        </View>
                    </View>

                    {/* 区切り線 */}
                    <Text style={styles.divider}>↓ 返信を作成 ↓</Text>

                    {/* 返信入力 */}
                    <View style={styles.section}>
                        <Text style={styles.sectionLabel}>返信（日本語で入力）</Text>
                        <TextInput
                            style={styles.textInput}
                            placeholder="返信を日本語で入力..."
                            placeholderTextColor="#666"
                            multiline
                            value={replyText}
                            onChangeText={setReplyText}
                        />
                    </View>

                    {/* 翻訳ボタン */}
                    <View style={styles.translateButtons}>
                        <TouchableOpacity
                            style={[styles.translateBtn, styles.translateBtnEn]}
                            onPress={() => translateReplyTo('en')}
                            disabled={isLoading}
                        >
                            <Text style={styles.translateBtnText}>🇺🇸 英語に翻訳</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={[styles.translateBtn, styles.translateBtnZh]}
                            onPress={() => translateReplyTo('zh-CN')}
                            disabled={isLoading}
                        >
                            <Text style={styles.translateBtnText}>🇨🇳 中国語に翻訳</Text>
                        </TouchableOpacity>
                    </View>

                    {/* 返信結果 */}
                    <View style={styles.section}>
                        <View style={styles.sectionHeader}>
                            <Text style={styles.sectionLabel}>翻訳された返信</Text>
                            <TouchableOpacity style={styles.copyBtn} onPress={copyReply}>
                                <Text style={styles.copyBtnText}>📑 コピー</Text>
                            </TouchableOpacity>
                        </View>
                        <View style={styles.resultBox}>
                            <Text style={styles.resultText}>
                                {replyResult || '翻訳結果がここに表示されます'}
                            </Text>
                        </View>
                    </View>
                </ScrollView>

                {/* ローディング */}
                {isLoading && (
                    <View style={styles.loading}>
                        <Text style={styles.loadingText}>翻訳中...</Text>
                    </View>
                )}
            </SafeAreaView>
        </SafeAreaProvider>
    );
}


const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0f0f1a',
    },
    scrollView: {
        flex: 1,
    },
    scrollContent: {
        padding: 16,
        paddingBottom: 32,
    },
    header: {
        fontSize: 24,
        fontWeight: '700',
        color: '#4facfe',
        textAlign: 'center',
        marginBottom: 20,
    },
    pasteBtn: {
        backgroundColor: '#00d26a',
        padding: 20,
        borderRadius: 16,
        marginBottom: 16,
    },
    pasteBtnText: {
        color: 'white',
        fontSize: 18,
        fontWeight: '700',
        textAlign: 'center',
    },
    section: {
        backgroundColor: '#1a1a2e',
        borderRadius: 16,
        padding: 16,
        marginBottom: 16,
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 12,
    },
    sectionLabel: {
        fontSize: 12,
        fontWeight: '600',
        color: '#a0a0a0',
        textTransform: 'uppercase',
        marginBottom: 8,
    },
    textInput: {
        backgroundColor: '#16213e',
        borderRadius: 12,
        padding: 14,
        color: '#eaeaea',
        fontSize: 16,
        minHeight: 80,
        textAlignVertical: 'top',
    },
    langInfo: {
        marginTop: 8,
        fontSize: 12,
        color: '#4facfe',
    },
    resultBox: {
        backgroundColor: '#16213e',
        borderRadius: 12,
        padding: 14,
        minHeight: 80,
    },
    resultText: {
        color: '#eaeaea',
        fontSize: 16,
        lineHeight: 24,
    },
    copyBtn: {
        backgroundColor: '#16213e',
        paddingHorizontal: 14,
        paddingVertical: 8,
        borderRadius: 8,
    },
    copyBtnText: {
        color: '#eaeaea',
        fontSize: 14,
    },
    divider: {
        textAlign: 'center',
        color: '#a0a0a0',
        fontSize: 14,
        marginVertical: 16,
    },
    translateButtons: {
        flexDirection: 'row',
        gap: 12,
        marginBottom: 16,
    },
    translateBtn: {
        flex: 1,
        padding: 16,
        borderRadius: 16,
        alignItems: 'center',
    },
    translateBtnEn: {
        backgroundColor: '#4facfe',
    },
    translateBtnZh: {
        backgroundColor: '#ff6b6b',
    },
    translateBtnText: {
        color: 'white',
        fontSize: 16,
        fontWeight: '700',
    },
    loading: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(15, 15, 26, 0.9)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    loadingText: {
        color: 'white',
        fontSize: 18,
    },
});
