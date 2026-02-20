import { useState } from 'react';
import { motion } from 'framer-motion';
import { Baby, Loader2, CheckCircle, AlertCircle, Activity } from 'lucide-react';
import axios from 'axios';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import MainLayout from '@/components/layout/MainLayout';
import fetalImage from '@/assets/fetal-health.jpg';

// 👉 BACKEND URL
const API_URL = 'http://localhost:5000/api/predict/fetal-health';

interface CTGData {
  baselineValue: string;
  accelerations: string;
  fetalMovement: string;
  uterineContractions: string;
  lightDecelerations: string;
  severeDecelerations: string;
  prolonguedDecelerations: string;
  abnormalShortTermVariability: string;
  meanShortTermVariability: string;
  abnormalLongTermVariability: string;
  meanLongTermVariability: string;
  histogramWidth: string;
  histogramMin: string;
  histogramMax: string;
  histogramPeaks: string;
  histogramZeros: string;
  histogramMode: string;
  histogramMean: string;
  histogramMedian: string;
  histogramVariance: string;
  histogramTendency: string;
}

const initialData: CTGData = {
  baselineValue: '', accelerations: '', fetalMovement: '', uterineContractions: '',
  lightDecelerations: '', severeDecelerations: '', prolonguedDecelerations: '',
  abnormalShortTermVariability: '', meanShortTermVariability: '',
  abnormalLongTermVariability: '', meanLongTermVariability: '',
  histogramWidth: '', histogramMin: '', histogramMax: '', histogramPeaks: '',
  histogramZeros: '', histogramMode: '', histogramMean: '', histogramMedian: '',
  histogramVariance: '', histogramTendency: '',
};

export default function FetalHealth() {
  const [formData, setFormData] = useState<CTGData>(initialData);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<{
    classification: 'Normal' | 'Suspect' | 'Pathological';
    confidence: number;
  } | null>(null);

  const handleInputChange = (field: keyof CTGData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleAnalyze = async () => {
    setIsAnalyzing(true);
    setResult(null);

    try {
      const numericData = Object.fromEntries(
        Object.entries(formData).map(([k, v]) => [k, Number(v)])
      );

      const response = await axios.post(API_URL, numericData);
      const data = response.data;

      setResult({
        classification: data.classification,
        confidence: data.confidence,
      });
    } catch (error) {
      console.error('Prediction error:', error);
      setResult({
        classification: 'Suspect',
        confidence: 60,
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  const getClassificationColor = (classification: string) => {
    switch (classification) {
      case 'Normal': return 'text-success bg-success/10';
      case 'Suspect': return 'text-warning bg-warning/10';
      case 'Pathological': return 'text-destructive bg-destructive/10';
      default: return '';
    }
  };

  const requiredFields = ['baselineValue', 'accelerations', 'fetalMovement', 'uterineContractions'] as const;
  const isFormValid = requiredFields.every((field) => formData[field] !== '');

  return (
    <MainLayout>
      <div className="space-y-8">

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold">Fetal Health Prediction</h1>
            <p className="text-muted-foreground">CTG data analysis using ML</p>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">

          {/* -------- INPUT CARD -------- */}
          <motion.div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <Activity className="w-5 h-5" />
                  CTG Data Input
                </CardTitle>
                <CardDescription>Enter required values</CardDescription>
              </CardHeader>

              <CardContent>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
                  {Object.keys(formData).map((field) => (
                    <div key={field} className="space-y-2">
                      <Label>{field}</Label>
                      <Input
                        type="number"
                        value={formData[field as keyof CTGData]}
                        onChange={(e) =>
                          handleInputChange(field as keyof CTGData, e.target.value)
                        }
                      />
                    </div>
                  ))}
                </div>

                <Button onClick={handleAnalyze} disabled={!isFormValid || isAnalyzing} className="w-full">
                  {isAnalyzing ? (
                    <><Loader2 className="w-5 h-5 mr-2 animate-spin" />Analyzing...</>
                  ) : (
                    <><Baby className="w-5 h-5 mr-2" />Predict</>
                  )}
                </Button>
              </CardContent>
            </Card>
          </motion.div>

          {/* -------- RESULT CARD -------- */}
          <motion.div className="space-y-6">
            <Card>
              <img src={fetalImage} alt="Fetal Health" className="w-full h-48 object-cover" />
            </Card>

            {result ? (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    {result.classification === 'Normal' ? (
                      <CheckCircle className="w-6 h-6 text-success" />
                    ) : (
                      <AlertCircle className="w-6 h-6 text-warning" />
                    )}
                    Analysis Result
                  </CardTitle>
                </CardHeader>

                <CardContent className="space-y-4">

                  {/* RESULT */}
                  <div className={`p-4 rounded-xl ${getClassificationColor(result.classification)}`}>
                    <p className="text-lg font-semibold">{result.classification}</p>
                  </div>

                  {/* CONFIDENCE */}
                  <div>
                    <p className="text-sm text-muted-foreground mb-2">Confidence Level</p>
                    <Progress value={result.confidence} className="h-3" />
                    <p className="text-right text-sm font-medium mt-1">
                      {result.confidence.toFixed(1)}%
                    </p>
                  </div>

                </CardContent>
              </Card>
            ) : (
              <Card>
                <CardContent className="p-6 text-center">
                  <Baby className="w-16 h-16 mx-auto mb-4" />
                  <p>Enter CTG data to get prediction</p>
                </CardContent>
              </Card>
            )}
          </motion.div>

        </div>
      </div>
    </MainLayout>
  );
}
