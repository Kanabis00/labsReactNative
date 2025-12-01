import React, { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    ScrollView,
    KeyboardAvoidingView,
    Platform,
} from 'react-native';

const VectorAngleCalculator = () => {
    const [a1, setA1] = useState('');
    const [a2, setA2] = useState('');
    const [b1, setB1] = useState('');
    const [b2, setB2] = useState('');
    const [result, setResult] = useState(null);
    const [calculationSteps, setCalculationSteps] = useState('');

    const calculateAngle = () => {
        // Преобразуем введенные значения в числа
        const numA1 = parseFloat(a1);
        const numA2 = parseFloat(a2);
        const numB1 = parseFloat(b1);
        const numB2 = parseFloat(b2);

        // Проверяем корректность ввода
        if (isNaN(numA1) || isNaN(numA2) || isNaN(numB1) || isNaN(numB2)) {
            setResult('Ошибка: введите корректные числа');
            setCalculationSteps('');
            return;
        }

        // Вычисляем скалярное произведение
        const dotProduct = numA1 * numB1 + numA2 * numB2;

        // Вычисляем модули векторов
        const magnitudeA = Math.sqrt(numA1 * numA1 + numA2 * numA2);
        const magnitudeB = Math.sqrt(numB1 * numB1 + numB2 * numB2);

        // Проверяем, чтобы модули не были нулевыми
        if (magnitudeA === 0 || magnitudeB === 0) {
            setResult("Ошибка: один из векторов нулевой");
            setCalculationSteps('');
            return;
        }

        // Вычисляем косинус угла
        const cosAlpha = dotProduct / (magnitudeA * magnitudeB);

        // Формируем шаги вычисления
        const steps = `
Шаги вычисления:

1. Вектор a = (${numA1}, ${numA2})
2. Вектор b = (${numB1}, ${numB2})

3. Скалярное произведение:
   a · b = (${numA1} × ${numB1}) + (${numA2} × ${numB2}) = ${dotProduct}

4. Модуль вектора a:
   |a| = √(${numA1}² + ${numA2}²) = √(${numA1 * numA1} + ${numA2 * numA2}) = ${magnitudeA.toFixed(4)}

5. Модуль вектора b:
   |b| = √(${numB1}² + ${numB2}²) = √(${numB1 * numB1} + ${numB2 * numB2}) = ${magnitudeB.toFixed(4)}

6. Косинус угла:
   cos(α) = (${dotProduct}) / (${magnitudeA.toFixed(4)} × ${magnitudeB.toFixed(4)}) = ${cosAlpha.toFixed(6)}
    `;

        setResult(cosAlpha);
        setCalculationSteps(steps);
    };

    const clearInputs = () => {
        setA1('');
        setA2('');
        setB1('');
        setB2('');
        setResult(null);
        setCalculationSteps('');
    };

    return (
        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
            <ScrollView contentContainerStyle={styles.scrollContainer}>
                <Text style={styles.title}>Косинус угла между векторами</Text>

                <Text style={styles.formula}>
                    cos(α) = (a · b) / (|a| × |b|)
                </Text>

                <View style={styles.inputContainer}>
                    <Text style={styles.vectorLabel}>Вектор a = (a₁, a₂)</Text>
                    <View style={styles.row}>
                        <TextInput
                            style={styles.input}
                            placeholder="a₁"
                            value={a1}
                            onChangeText={setA1}
                            keyboardType="numeric"
                        />
                        <TextInput
                            style={styles.input}
                            placeholder="a₂"
                            value={a2}
                            onChangeText={setA2}
                            keyboardType="numeric"
                        />
                    </View>

                    <Text style={[styles.vectorLabel, styles.marginTop]}>
                        Вектор b = (b₁, b₂)
                    </Text>
                    <View style={styles.row}>
                        <TextInput
                            style={styles.input}
                            placeholder="b₁"
                            value={b1}
                            onChangeText={setB1}
                            keyboardType="numeric"
                        />
                        <TextInput
                            style={styles.input}
                            placeholder="b₂"
                            value={b2}
                            onChangeText={setB2}
                            keyboardType="numeric"
                        />
                    </View>
                </View>

                <View style={styles.buttonContainer}>
                    <TouchableOpacity style={styles.button} onPress={calculateAngle}>
                        <Text style={styles.buttonText}>Вычислить</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={[styles.button, styles.clearButton]}
                        onPress={clearInputs}
                    >
                        <Text style={styles.buttonText}>Очистить</Text>
                    </TouchableOpacity>
                </View>

                {result !== null && (
                    <View style={styles.resultContainer}>
                        <Text style={styles.resultTitle}>Результат:</Text>
                        <Text style={styles.result}>
                            cos(α) = {typeof result === 'number' ? result.toFixed(6) : result}
                        </Text>

                        {typeof result === 'number' && (
                            <>
                                <Text style={styles.angleInfo}>
                                    Угол α ≈ {Math.acos(result) * (180 / Math.PI).toFixed(2)}°
                                </Text>
                                <Text style={styles.stepsTitle}>Подробное решение:</Text>
                                <Text style={styles.steps}>{calculationSteps}</Text>
                            </>
                        )}
                    </View>
                )}

                <View style={styles.infoContainer}>
                    <Text style={styles.infoTitle}>Формулы:</Text>
                    <Text style={styles.infoText}>
                        • Скалярное произведение: a · b = a₁b₁ + a₂b₂
                    </Text>
                    <Text style={styles.infoText}>
                        • Модуль вектора: |a| = √(a₁² + a₂²)
                    </Text>
                    <Text style={styles.infoText}>
                        • Косинус угла: cos(α) = (a · b) / (|a| × |b|)
                    </Text>
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
    },
    scrollContainer: {
        padding: 20,
        paddingBottom: 40,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 10,
        color: '#333',
    },
    formula: {
        fontSize: 18,
        textAlign: 'center',
        marginBottom: 20,
        color: '#666',
        fontStyle: 'italic',
    },
    inputContainer: {
        backgroundColor: 'white',
        padding: 15,
        borderRadius: 10,
        marginBottom: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    vectorLabel: {
        fontSize: 16,
        fontWeight: '600',
        marginBottom: 10,
        color: '#333',
    },
    marginTop: {
        marginTop: 15,
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    input: {
        flex: 1,
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 8,
        padding: 12,
        marginHorizontal: 5,
        fontSize: 16,
        backgroundColor: '#fafafa',
    },
    buttonContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 20,
    },
    button: {
        flex: 1,
        backgroundColor: '#007AFF',
        padding: 15,
        borderRadius: 8,
        marginHorizontal: 5,
        alignItems: 'center',
    },
    clearButton: {
        backgroundColor: '#FF3B30',
    },
    buttonText: {
        color: 'white',
        fontSize: 16,
        fontWeight: '600',
    },
    resultContainer: {
        backgroundColor: 'white',
        padding: 15,
        borderRadius: 10,
        marginBottom: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    resultTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 10,
        color: '#333',
    },
    result: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#007AFF',
        marginBottom: 10,
    },
    angleInfo: {
        fontSize: 16,
        color: '#666',
        marginBottom: 15,
        fontStyle: 'italic',
    },
    stepsTitle: {
        fontSize: 16,
        fontWeight: '600',
        marginBottom: 10,
        color: '#333',
    },
    steps: {
        fontSize: 14,
        color: '#666',
        lineHeight: 20,
    },
    infoContainer: {
        backgroundColor: '#e8f4f8',
        padding: 15,
        borderRadius: 10,
        borderLeftWidth: 4,
        borderLeftColor: '#007AFF',
    },
    infoTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 10,
        color: '#333',
    },
    infoText: {
        fontSize: 14,
        color: '#666',
        marginBottom: 5,
        lineHeight: 20,
    },
});

export default VectorAngleCalculator;