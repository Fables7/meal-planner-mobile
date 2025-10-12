import { Picker } from "@react-native-picker/picker";
import React, { useState } from "react";
import { Controller, FieldError } from "react-hook-form";
import { Modal, TouchableOpacity, View } from "react-native";
import { Button, Input } from "../ui";
import { Text } from "../ui/text";

interface SelectOption {
  readonly value: string;
  readonly label: string;
}

interface FormFieldProps {
  control: any;
  name: string;
  label: string;
  placeholder?: string;
  keyboardType?: "default" | "numeric" | "email-address";
  multiline?: boolean;
  numberOfLines?: number;
  className?: string;
  inputClassName?: string;
  error?: FieldError;
  type?: "text" | "number" | "select";
  selectOptions?: readonly SelectOption[];
  // For manual state management (when not using React Hook Form)
  value?: string | number;
  onChange?: (value: string | number) => void;
}

export const FormField: React.FC<FormFieldProps> = ({
  control,
  name,
  label,
  placeholder,
  keyboardType = "default",
  multiline = false,
  numberOfLines = 1,
  className = "",
  inputClassName = "",
  error,
  type = "text",
  selectOptions = [],
  value: manualValue,
  onChange: manualOnChange,
}) => {
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [tempValue, setTempValue] = useState("");

  const handleOpenModal = (currentValue: string) => {
    setTempValue(currentValue);
    setIsModalVisible(true);
  };

  const handleCloseModal = () => {
    setIsModalVisible(false);
  };

  const handleConfirm = (onChange: (value: string) => void) => {
    onChange(tempValue);
    setIsModalVisible(false);
  };

  const getSelectedLabel = (value: string) => {
    const option = selectOptions.find((opt) => opt.value === value);
    return option ? option.label : placeholder || "Select an option";
  };

  // If manual state management is used, render without Controller
  if (manualValue !== undefined && manualOnChange) {
    return (
      <View className={`mb-4 ${className}`}>
        {label && (
          <Text className="text-lg font-semibold text-foreground mb-2">
            {label}
          </Text>
        )}

        {type === "select" ? (
          <>
            <TouchableOpacity
              onPress={() => handleOpenModal(manualValue.toString())}
              className="bg-background border-2 border-border rounded-2xl px-4 py-3 flex-row justify-between items-center"
            >
              <Text className="text-lg font-semibold text-foreground">
                {getSelectedLabel(manualValue.toString())}
              </Text>
              <Text className="text-lg text-foreground">▼</Text>
            </TouchableOpacity>

            <Modal
              visible={isModalVisible}
              transparent={true}
              animationType="slide"
              onRequestClose={handleCloseModal}
            >
              <TouchableOpacity
                style={{ flex: 1 }}
                activeOpacity={1}
                onPress={handleCloseModal}
              >
                <View className="flex-1 justify-end bg-black/50">
                  <TouchableOpacity
                    activeOpacity={1}
                    onPress={(e) => e.stopPropagation()}
                  >
                    <View className="bg-background rounded-t-3xl p-6">
                      <View className="flex-row justify-between items-center mb-4">
                        <Text className="text-xl font-bold text-foreground">
                          Select {label}
                        </Text>
                        <TouchableOpacity
                          onPress={handleCloseModal}
                          className="bg-gray-200 rounded-full w-8 h-8 items-center justify-center"
                        >
                          <Text className="text-gray-600 font-bold">×</Text>
                        </TouchableOpacity>
                      </View>

                      <View style={{ height: 200, marginVertical: 10 }}>
                        <Picker
                          selectedValue={tempValue}
                          onValueChange={setTempValue}
                          style={{ color: "#ffffff", height: 200 }}
                        >
                          {selectOptions.map((option) => (
                            <Picker.Item
                              key={option.value}
                              label={option.label}
                              value={option.value}
                              color="#ffffff"
                            />
                          ))}
                        </Picker>
                      </View>

                      <View className="flex-row gap-3 mt-4">
                        <Button onPress={handleCloseModal} className="flex-1">
                          <Text>Cancel</Text>
                        </Button>
                        <Button
                          onPress={() => handleConfirm(manualOnChange)}
                          className="flex-1"
                          variant="primary"
                        >
                          <Text>Confirm</Text>
                        </Button>
                      </View>
                    </View>
                  </TouchableOpacity>
                </View>
              </TouchableOpacity>
            </Modal>
          </>
        ) : (
          <Input
            className={`text-lg ${inputClassName}`}
            placeholder={placeholder}
            value={
              type === "number"
                ? manualValue?.toString() || ""
                : manualValue?.toString() || ""
            }
            onChangeText={(text) => {
              if (type === "number") {
                manualOnChange(parseInt(text) || 0);
              } else {
                manualOnChange(text);
              }
            }}
            keyboardType={keyboardType}
            multiline={multiline}
            numberOfLines={numberOfLines}
          />
        )}

        {error && (
          <Text className="text-red-500 text-sm mt-1 font-semibold">
            {error.message}
          </Text>
        )}
      </View>
    );
  }

  return (
    <View className={`mb-4 ${className}`}>
      <Text className="text-lg font-semibold text-foreground mb-2">
        {label}
      </Text>

      <Controller
        control={control}
        name={name}
        render={({ field: { onChange, value } }) => (
          <View>
            {type === "select" ? (
              <>
                <TouchableOpacity
                  onPress={() => handleOpenModal(value || "")}
                  className="bg-background border-2 border-border rounded-2xl px-4 py-3 flex-row justify-between items-center"
                >
                  <Text className="text-lg font-semibold text-foreground">
                    {getSelectedLabel(value || "")}
                  </Text>
                  <Text className="text-lg text-foreground">▼</Text>
                </TouchableOpacity>

                <Modal
                  visible={isModalVisible}
                  transparent={true}
                  animationType="slide"
                  onRequestClose={handleCloseModal}
                >
                  <TouchableOpacity
                    style={{ flex: 1 }}
                    activeOpacity={1}
                    onPress={handleCloseModal}
                  >
                    <View className="flex-1 justify-end bg-black/50">
                      <TouchableOpacity
                        activeOpacity={1}
                        onPress={(e) => e.stopPropagation()}
                      >
                        <View className="bg-background rounded-t-3xl p-6">
                          <View className="flex-row justify-between items-center mb-4">
                            <Text className="text-xl font-bold text-foreground">
                              Select {label}
                            </Text>
                            <TouchableOpacity
                              onPress={handleCloseModal}
                              className="bg-gray-200 rounded-full w-8 h-8 items-center justify-center"
                            >
                              <Text className="text-gray-600 font-bold">×</Text>
                            </TouchableOpacity>
                          </View>

                          <View style={{ height: 200, marginVertical: 10 }}>
                            <Picker
                              selectedValue={tempValue}
                              onValueChange={setTempValue}
                              style={{ color: "#ffffff", height: 200 }}
                            >
                              {selectOptions.map((option) => (
                                <Picker.Item
                                  key={option.value}
                                  label={option.label}
                                  value={option.value}
                                  color="#ffffff"
                                />
                              ))}
                            </Picker>
                          </View>

                          <View className="flex-row gap-3 mt-4">
                            <Button
                              onPress={handleCloseModal}
                              className="flex-1"
                            >
                              <Text>Cancel</Text>
                            </Button>
                            <Button
                              onPress={() => handleConfirm(onChange)}
                              className="flex-1"
                              variant="primary"
                            >
                              <Text>Confirm</Text>
                            </Button>
                          </View>
                        </View>
                      </TouchableOpacity>
                    </View>
                  </TouchableOpacity>
                </Modal>
              </>
            ) : (
              <Input
                className={`text-lg ${inputClassName}`}
                placeholder={placeholder}
                value={type === "number" ? value?.toString() || "" : value}
                onChangeText={(text) => {
                  if (type === "number") {
                    onChange(parseInt(text) || 0);
                  } else {
                    onChange(text);
                  }
                }}
                keyboardType={keyboardType}
                multiline={multiline}
                numberOfLines={numberOfLines}
              />
            )}
            {error && (
              <Text className="text-red-500 text-sm mt-1 font-semibold">
                {error.message}
              </Text>
            )}
          </View>
        )}
      />
    </View>
  );
};
