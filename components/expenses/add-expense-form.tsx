"use client";

import type React from "react";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { DollarSign, Users, Percent, Calculator } from "lucide-react";

interface Member {
  id: string;
  name: string;
  email: string;
}

interface SplitOption {
  memberId: string;
  amount: number;
  percentage: number;
  included: boolean;
}

interface AddExpenseFormProps {
  groupId: string;
  members: Member[];
  onSubmit: (expense: any) => void;
  onCancel: () => void;
}

export function AddExpenseForm({
  groupId,
  members,
  onSubmit,
  onCancel,
}: AddExpenseFormProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  const [paidBy, setPaidBy] = useState("");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [splitType, setSplitType] = useState<"equal" | "custom" | "percentage">(
    "equal"
  );
  const [splitOptions, setSplitOptions] = useState<SplitOption[]>(
    members.map((member) => ({
      memberId: member.id,
      amount: 0,
      percentage: 0,
      included: true,
    }))
  );

  const totalAmount = Number.parseFloat(amount) || 0;
  const includedMembers = splitOptions.filter((option) => option.included);
  const equalSplit =
    includedMembers.length > 0 ? totalAmount / includedMembers.length : 0;

  const updateSplitOption = (
    memberId: string,
    field: keyof SplitOption,
    value: any
  ) => {
    setSplitOptions((prev) =>
      prev.map((option) =>
        option.memberId === memberId ? { ...option, [field]: value } : option
      )
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Calculate final splits based on type
    let finalSplits = splitOptions.filter((option) => option.included);

    if (splitType === "equal") {
      finalSplits = finalSplits.map((option) => ({
        ...option,
        amount: equalSplit,
        percentage: 100 / includedMembers.length,
      }));
    } else if (splitType === "percentage") {
      finalSplits = finalSplits.map((option) => ({
        ...option,
        amount: (totalAmount * option.percentage) / 100,
      }));
    }

    const expense = {
      title,
      amount: totalAmount,
      description,
      paidBy,
      date,
      splitType,
      splits: finalSplits,
      groupId,
    };

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));

    console.log("Creating expense:", expense);
    onSubmit(expense);
    setIsLoading(false);
  };

  const getTotalCustomAmount = () => {
    return splitOptions
      .filter((option) => option.included)
      .reduce((sum, option) => sum + option.amount, 0);
  };

  const getTotalPercentage = () => {
    return splitOptions
      .filter((option) => option.included)
      .reduce((sum, option) => sum + option.percentage, 0);
  };

  return (
    <Card className="max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <DollarSign className="h-5 w-5" />
          Add New Expense
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form
          onSubmit={handleSubmit}
          className="space-y-6"
        >
          {/* Basic Info */}
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="title">Expense Title</Label>
              <Input
                id="title"
                placeholder="e.g., Dinner at restaurant"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="amount">Amount</Label>
              <Input
                id="amount"
                type="text"
                step="0.01"
                placeholder="0.00"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description (Optional)</Label>
            <Textarea
              id="description"
              placeholder="Additional details about the expense..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={2}
            />
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="paid-by">Paid By</Label>
              <Select
                value={paidBy}
                onValueChange={setPaidBy}
                required
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select who paid" />
                </SelectTrigger>
                <SelectContent>
                  {members.map((member) => (
                    <SelectItem
                      key={member.id}
                      value={member.id}
                    >
                      {member.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="date">Date</Label>
              <Input
                id="date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
              />
            </div>
          </div>

          {/* Split Options */}
          <div className="space-y-4">
            <Label>How to split this expense?</Label>
            <RadioGroup
              value={splitType}
              onValueChange={(value: any) => setSplitType(value)}
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem
                  value="equal"
                  id="equal"
                />
                <Label
                  htmlFor="equal"
                  className="flex items-center gap-2"
                >
                  <Users className="h-4 w-4" />
                  Split equally
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem
                  value="custom"
                  id="custom"
                />
                <Label
                  htmlFor="custom"
                  className="flex items-center gap-2"
                >
                  <Calculator className="h-4 w-4" />
                  Custom amounts
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem
                  value="percentage"
                  id="percentage"
                />
                <Label
                  htmlFor="percentage"
                  className="flex items-center gap-2"
                >
                  <Percent className="h-4 w-4" />
                  By percentage
                </Label>
              </div>
            </RadioGroup>
          </div>

          {/* Member Split Details */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <Label>Split between members</Label>
              {splitType === "equal" && (
                <Badge variant="outline">
                  ${equalSplit.toFixed(2)} each ({includedMembers.length}{" "}
                  members)
                </Badge>
              )}
              {splitType === "custom" && (
                <Badge
                  variant={
                    getTotalCustomAmount() === totalAmount
                      ? "default"
                      : "destructive"
                  }
                >
                  ${getTotalCustomAmount().toFixed(2)} / $
                  {totalAmount.toFixed(2)}
                </Badge>
              )}
              {splitType === "percentage" && (
                <Badge
                  variant={
                    getTotalPercentage() === 100 ? "default" : "destructive"
                  }
                >
                  {getTotalPercentage().toFixed(1)}% / 100%
                </Badge>
              )}
            </div>

            <div className="space-y-3">
              {members.map((member) => {
                const option = splitOptions.find(
                  (opt) => opt.memberId === member.id
                )!;
                return (
                  <div
                    key={member.id}
                    className="flex items-center gap-3 p-3 bg-muted rounded-lg"
                  >
                    <Checkbox
                      checked={option.included}
                      onCheckedChange={(checked) =>
                        updateSplitOption(member.id, "included", checked)
                      }
                    />
                    <div className="flex-1">
                      <p className="font-medium">{member.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {member.email}
                      </p>
                    </div>
                    {option.included && (
                      <div className="flex items-center gap-2">
                        {splitType === "equal" && (
                          <Badge variant="outline">
                            ${equalSplit.toFixed(2)}
                          </Badge>
                        )}
                        {splitType === "custom" && (
                          <Input
                            type="number"
                            step="0.01"
                            placeholder="0.00"
                            value={option.amount || ""}
                            onChange={(e) =>
                              updateSplitOption(
                                member.id,
                                "amount",
                                Number.parseFloat(e.target.value) || 0
                              )
                            }
                            className="w-24"
                          />
                        )}
                        {splitType === "percentage" && (
                          <div className="flex items-center gap-1">
                            <Input
                              type="number"
                              step="0.1"
                              placeholder="0"
                              value={option.percentage || ""}
                              onChange={(e) =>
                                updateSplitOption(
                                  member.id,
                                  "percentage",
                                  Number.parseFloat(e.target.value) || 0
                                )
                              }
                              className="w-20"
                            />
                            <span className="text-sm">%</span>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <Button
              type="submit"
              disabled={
                isLoading ||
                !title.trim() ||
                !amount ||
                !paidBy ||
                includedMembers.length === 0 ||
                (splitType === "custom" &&
                  getTotalCustomAmount() !== totalAmount) ||
                (splitType === "percentage" && getTotalPercentage() !== 100)
              }
            >
              {isLoading ? "Adding..." : "Add Expense"}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={onCancel}
            >
              Cancel
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
