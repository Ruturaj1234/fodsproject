#include <iostream>
#include <fstream>
#include <vector>
#include <string>
#include <sstream>
#include <algorithm>
using namespace std;

void write_json(const vector<int>& arr, int target,
                const vector<int>& checkIndices,
                const vector<bool>& foundStates,
                const vector<string>& messages,
                int resultIndex, const string &outpath) {
    ofstream out(outpath);
    if (!out.is_open()) {
        cerr << "❌ Failed to open file for writing: " << outpath << endl;
        return;
    }

    out << "{\n";
    out << "  \"array\": [";
    for (size_t i = 0; i < arr.size(); ++i) {
        out << arr[i];
        if (i + 1 < arr.size()) out << ", ";
    }
    out << "],\n";

    out << "  \"target\": " << target << ",\n";
    out << "  \"steps\": [\n";
    for (size_t i = 0; i < checkIndices.size(); ++i) {
        out << "    {\n";
        out << "      \"low\": " << (i > 0 ? checkIndices[i - 1] : 0) << ",\n";
        out << "      \"mid\": " << checkIndices[i] << ",\n";
        out << "      \"high\": " << (i < checkIndices.size() - 1 ? checkIndices[i + 1] : (int)arr.size() - 1) << ",\n";
        out << "      \"value\": " << arr[checkIndices[i]] << ",\n";
        out << "      \"found\": " << (foundStates[i] ? "true" : "false") << ",\n";
        out << "      \"message\": \"" << messages[i] << "\"\n";
        out << "    }";
        if (i + 1 < checkIndices.size()) out << ",";
        out << "\n";
    }
    out << "  ],\n";

    out << "  \"result\": {\n";
    out << "    \"found\": " << (resultIndex != -1 ? "true" : "false") << ",\n";
    out << "    \"index\": " << resultIndex << ",\n";
    out << "    \"comparisons\": " << checkIndices.size() << "\n";
    out << "  }\n";
    out << "}\n";

    out.close();
}

int main() {
    string input;
    cout << "Enter sorted array elements separated by commas (e.g., 10,20,30): ";
    getline(cin, input);
    if (input.empty()) {
        cout << "❌ No input provided. JSON not generated.\n";
        return 0;
    }

    vector<int> arr;
    stringstream ss(input);
    string token;
    while (getline(ss, token, ',')) {
        try { arr.push_back(stoi(token)); } catch (...) {}
    }

    if (arr.empty()) {
        cout << "❌ Invalid array input. JSON not generated.\n";
        return 0;
    }

    cout << "Enter target value to search: ";
    getline(cin, input);
    if (input.empty()) {
        cout << "❌ No target provided. JSON not generated.\n";
        return 0;
    }

    int target = stoi(input);
    sort(arr.begin(), arr.end());

    vector<int> checkIndices;
    vector<bool> foundStates;
    vector<string> messages;

    int low = 0, high = arr.size() - 1, resultIndex = -1;

    while (low <= high) {
        int mid = low + (high - low) / 2;
        checkIndices.push_back(mid);

        if (arr[mid] == target) {
            foundStates.push_back(true);
            messages.push_back("Target " + to_string(target) + " found at index " + to_string(mid));
            resultIndex = mid;
            break;
        } else if (arr[mid] < target) {
            foundStates.push_back(false);
            messages.push_back("Target > " + to_string(arr[mid]) + ", searching right half");
            low = mid + 1;
        } else {
            foundStates.push_back(false);
            messages.push_back("Target < " + to_string(arr[mid]) + ", searching left half");
            high = mid - 1;
        }
    }

    if (resultIndex == -1) {
        checkIndices.push_back(-1);
        foundStates.push_back(false);
        messages.push_back("Target " + to_string(target) + " not found in array");
    }

    string outpath = "../frontend/public/data/binarySearchData.json";
    write_json(arr, target, checkIndices, foundStates, messages, resultIndex, outpath);
    cout << "✅ JSON generated at: " << outpath << endl;

    return 0;
}
