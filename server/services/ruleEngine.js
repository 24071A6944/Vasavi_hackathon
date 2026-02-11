/**
 * Rule-Based Logic Engine
 * Analyzes inputs to generate recommendations.
 */

const evaluateConditions = (farmerInput, sensorData, weatherData) => {
    const recommendations = [];
    const { crop, stage, fertilizer, daysSinceFertilizer, pesticide } = farmerInput;
    const { soilMoisture, temperature, humidity } = sensorData;
    const { condition, chanceOfRain } = weatherData;

    // --- IRRIGATION RULES ---
    if (soilMoisture < 30) {
        recommendations.push({
            type: 'Irrigation',
            risk: 'High',
            action: 'Irrigate immediately',
            reason: `Soil moisture is critically low (${soilMoisture}%). ${crop} at ${stage} stage needs water.`,
            consequence: 'Severe wilting and potential yield loss.'
        });
    } else if (soilMoisture > 80) {
        recommendations.push({
            type: 'Drainage',
            risk: 'High',
            action: 'Stop irrigation & Ensure drainage',
            reason: `Soil moisture is excessive (${soilMoisture}%). Risk of root rot.`,
            consequence: 'Root asphyxiation and fungal infection.'
        });
    } else if (soilMoisture < 50 && stage === 'Late') {
        recommendations.push({
            type: 'Irrigation',
            risk: 'Medium',
            action: 'Schedule light irrigation',
            reason: 'Flowering/Harvest stage requires consistent moisture.',
            consequence: 'Grain filling may be affected.'
        });
    }

    // --- FERTILIZER RULES ---
    const daysSince = parseInt(daysSinceFertilizer) || 0;

    if (fertilizer === 'Urea' && daysSince < 2 && chanceOfRain > 60) {
        recommendations.push({
            type: 'Fertilizer',
            risk: 'High',
            action: 'Monitor field for runoff',
            reason: 'Heavy rain predicted shortly after Urea application.',
            consequence: 'Fertilizer leaching and financial loss.'
        });
    }

    if (daysSince > 14 && stage === 'Mid' && soilMoisture > 40 && soilMoisture < 70) {
        recommendations.push({
            type: 'Nutrition',
            risk: 'Low',
            action: 'Consider top-dressing',
            reason: 'Vegetative stage requires high nitrogen. Conditions are optimal.',
            consequence: 'Slower growth rate if nutrients are depleted.'
        });
    }

    // --- DISEASE/PEST RULES ---
    if (humidity > 80 && temperature > 25) {
        recommendations.push({
            type: 'Disease',
            risk: 'High',
            action: 'Apply preventive fungicide',
            reason: 'High humidity (>80%) and warm temps favor fungal growth.',
            consequence: 'Rapid spread of blast/rust diseases.'
        });
    }

    if (pesticide === 'No' && humidity > 70 && stage === 'Mid') {
        recommendations.push({
            type: 'Pest',
            risk: 'Medium',
            action: 'Scout for pests',
            reason: 'Humid conditions at vegetative stage attract pests.',
            consequence: 'Pest infestation could damage foliage.'
        });
    }

    // --- WEATHER ALERTS ---
    if (condition === 'Stormy' || condition === 'Windy') {
        recommendations.push({
            type: 'Weather',
            risk: 'High',
            action: 'Delay spraying operations',
            reason: 'High winds will cause spray drift.',
            consequence: 'Ineffective spraying and wastage.'
        });
    }

    return recommendations;
};

module.exports = { evaluateConditions };
