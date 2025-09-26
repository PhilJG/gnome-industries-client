import React, { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { useConfetti } from "../hooks/useConfetti";
import Button from "./Button";
import Input from "./Input";
import LoadingSpinner from "./LoadingSpinner";
import { CheckCircle, Star, Leaf, Award, ArrowRight } from "lucide-react";

const OnboardingSurvey = ({ onComplete, onBackToMain }) => {
  const { user, updateUser } = useAuth();
  const { triggerCelebration, triggerPointsEarned } = useConfetti();
  const [currentStep, setCurrentStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [surveyData, setSurveyData] = useState({
    sustainabilityInterest: "",
    shoppingFrequency: "",
    favoriteStores: "",
    sustainabilityGoals: "",
    preferredRewards: "",
    newsletterSignup: false,
  });

  const steps = [
    {
      title: "Welcome to Sustainability Rewards!",
      subtitle: "Let's get to know you better",
      icon: <Star className="w-8 h-8 text-primary-600" />,
    },
    {
      title: "Your Sustainability Journey",
      subtitle: "Help us personalize your experience",
      icon: <Leaf className="w-8 h-8 text-green-600" />,
    },
    {
      title: "Shopping Preferences",
      subtitle: "Tell us about your shopping habits",
      icon: <Award className="w-8 h-8 text-secondary-600" />,
    },
    {
      title: "Congratulations!",
      subtitle: "You've earned your first points!",
      icon: <CheckCircle className="w-8 h-8 text-green-600" />,
    },
  ];

  const handleInputChange = (field, value) => {
    setSurveyData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      handleComplete();
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleComplete = async () => {
    setLoading(true);

    // Simulate API call to submit survey
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // Trigger confetti celebration
    triggerCelebration();

    // Update user points (simulate +25 points for sign-up bonus)
    const newPoints = (user?.points || 0) + 25;
    updateUser({ points: newPoints });

    setLoading(false);

    // Call completion callback after a delay
    setTimeout(() => {
      onComplete();
    }, 2000);
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 0:
        return (
          <div className="text-center space-y-6">
            <div className="mx-auto w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center">
              {steps[0].icon}
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                {steps[0].title}
              </h2>
              <p className="text-gray-600">{steps[0].subtitle}</p>
            </div>
            <div className="bg-primary-50 rounded-lg p-4">
              <p className="text-sm text-primary-800">
                <strong>🎉 You've earned 25 points just for signing up!</strong>
                <br />
                Complete this quick survey to unlock even more rewards.
              </p>
            </div>
          </div>
        );

      case 1:
        return (
          <div className="space-y-6">
            <div className="text-center">
              <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                {steps[1].icon}
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                {steps[1].title}
              </h2>
              <p className="text-gray-600">{steps[1].subtitle}</p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  How interested are you in sustainable shopping?
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    "Very interested",
                    "Somewhat interested",
                    "Neutral",
                    "Not very interested",
                  ].map((option) => (
                    <button
                      key={option}
                      onClick={() =>
                        handleInputChange("sustainabilityInterest", option)
                      }
                      className={`p-3 text-sm rounded-lg border transition-colors ${
                        surveyData.sustainabilityInterest === option
                          ? "border-primary-500 bg-primary-50 text-primary-700"
                          : "border-gray-300 hover:border-gray-400"
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  What are your main sustainability goals?
                </label>
                <textarea
                  value={surveyData.sustainabilityGoals}
                  onChange={(e) =>
                    handleInputChange("sustainabilityGoals", e.target.value)
                  }
                  placeholder="e.g., Reduce plastic waste, support local businesses, buy organic products..."
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  rows={3}
                />
              </div>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <div className="text-center">
              <div className="mx-auto w-16 h-16 bg-secondary-100 rounded-full flex items-center justify-center mb-4">
                {steps[2].icon}
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                {steps[2].title}
              </h2>
              <p className="text-gray-600">{steps[2].subtitle}</p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  How often do you shop for groceries?
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    "Daily",
                    "2-3 times a week",
                    "Weekly",
                    "Bi-weekly",
                    "Monthly",
                    "Rarely",
                  ].map((option) => (
                    <button
                      key={option}
                      onClick={() =>
                        handleInputChange("shoppingFrequency", option)
                      }
                      className={`p-3 text-sm rounded-lg border transition-colors ${
                        surveyData.shoppingFrequency === option
                          ? "border-primary-500 bg-primary-50 text-primary-700"
                          : "border-gray-300 hover:border-gray-400"
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <Input
                  label="What are your favorite types of stores?"
                  value={surveyData.favoriteStores}
                  onChange={(e) =>
                    handleInputChange("favoriteStores", e.target.value)
                  }
                  placeholder="e.g., Organic markets, local boutiques, eco-friendly stores..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  What rewards interest you most?
                </label>
                <div className="grid grid-cols-1 gap-2">
                  {[
                    "Discounts on eco-friendly products",
                    "Exclusive access to new products",
                    "Donations to environmental causes",
                    "Free samples of sustainable products",
                  ].map((option) => (
                    <button
                      key={option}
                      onClick={() =>
                        handleInputChange("preferredRewards", option)
                      }
                      className={`p-3 text-sm rounded-lg border transition-colors text-left ${
                        surveyData.preferredRewards === option
                          ? "border-primary-500 bg-primary-50 text-primary-700"
                          : "border-gray-300 hover:border-gray-400"
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="newsletter"
                  checked={surveyData.newsletterSignup}
                  onChange={(e) =>
                    handleInputChange("newsletterSignup", e.target.checked)
                  }
                  className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                />
                <label
                  htmlFor="newsletter"
                  className="ml-2 text-sm text-gray-700"
                >
                  Send me tips and updates about sustainable shopping
                </label>
              </div>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="text-center space-y-6">
            <div className="mx-auto w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
              {steps[3].icon}
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">
                {steps[3].title}
              </h2>
              <p className="text-gray-600 text-lg">{steps[3].subtitle}</p>
            </div>

            <div className="bg-gradient-to-r from-primary-50 to-secondary-50 rounded-xl p-6">
              <div className="flex items-center justify-center mb-4">
                <Award className="w-8 h-8 text-primary-600 mr-2" />
                <span className="text-2xl font-bold text-primary-600">
                  +25 Points
                </span>
              </div>
              <p className="text-primary-800 font-medium">
                Sign-up bonus earned!
              </p>
              <p className="text-sm text-primary-600 mt-1">
                Complete surveys and scans to earn more points
              </p>
            </div>

            <div className="bg-white rounded-lg p-4 border border-gray-200">
              <h3 className="font-semibold text-gray-900 mb-2">What's Next?</h3>
              <div className="space-y-2 text-sm text-gray-600">
                <div className="flex items-center">
                  <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                  Discover sustainable stores near you
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                  Complete surveys to earn points
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                  Scan NFC tags for instant rewards
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Toolbar */}
      <div className="bg-white shadow-sm border-b p-4">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center">
            <button
              onClick={onBackToMain}
              className="mr-4 p-2 hover:bg-gray-100 rounded-full transition-colors"
              title="Back to main page"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>
            <h1 className="text-xl font-semibold text-gray-800">
              Onboarding Survey
            </h1>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary-500 rounded-full flex items-center justify-center">
              <span className="text-white font-semibold text-sm">
                {user?.firstName?.charAt(0) || "U"}
              </span>
            </div>
            <span className="text-sm font-medium text-gray-700">
              {user?.firstName || "User"}
            </span>
          </div>
        </div>
      </div>

      {/* Survey Content */}
      <div className="flex items-center justify-center p-4 min-h-[calc(100vh-80px)]">
        <div className="max-w-2xl w-full">
          <div className="bg-white rounded-2xl shadow-xl p-8">
            {/* Progress Bar */}
            <div className="mb-8">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">
                  Step {currentStep + 1} of {steps.length}
                </span>
                <span className="text-sm text-gray-500">
                  {Math.round(((currentStep + 1) / steps.length) * 100)}%
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-gradient-to-r from-primary-500 to-secondary-500 h-2 rounded-full transition-all duration-300"
                  style={{
                    width: `${((currentStep + 1) / steps.length) * 100}%`,
                  }}
                />
              </div>
            </div>

            {/* Step Content */}
            <div className="mb-8">{renderStepContent()}</div>

            {/* Navigation */}
            <div className="flex justify-between">
              <Button
                variant="outline"
                onClick={handleBack}
                disabled={currentStep === 0}
              >
                Back
              </Button>

              <Button
                onClick={handleNext}
                loading={loading}
                disabled={loading}
                className="flex items-center"
              >
                {loading ? (
                  <LoadingSpinner size="sm" />
                ) : currentStep === steps.length - 1 ? (
                  "Get Started!"
                ) : (
                  <>
                    Next
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OnboardingSurvey;
