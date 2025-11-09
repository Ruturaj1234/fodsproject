#include <iostream>
#include <fstream>
#include <vector>
#include <string>
#include <sstream>
using namespace std;

vector<int> getUserInput(int &target) {
    vector<int> arr;
    string line;

    cout << "Enter array elements separated by commas (e.g., 10,20,30): ";
    getline(cin, line);
    if (line.empty()) return {}; // No input, return empty

    string token;
    stringstream ss(line);
    while (getline(ss, token, ',')) {
        try { arr.push_back(stoi(token)); } catch (...) {}
    }

    cout << "Enter target value to search: ";
    getline(cin, line);
    if (line.empty()) {
        arr.clear();
        return {};
    }
    try { target = stoi(line); } catch (...) { target = 0; }

    return arr;
}

void write_json(const vector<int>& arr, int target, 
                const vector<int>& checkIndices, 
                const vector<bool>& foundStates,
                const vector<string>& messages,
                int resultIndex, const string &outpath) {
    ofstream out(outpath);
    out << "{\n";
    
    out << "  \"array\": [";
    for (size_t i = 0; i < arr.size(); ++i) {
        out << arr[i];
        if (i+1 < arr.size()) out << ", ";
    }
    out << "],\n";
    
    out << "  \"target\": " << target << ",\n";
    
    out << "  \"steps\": [\n";
    for (size_t i = 0; i < checkIndices.size(); ++i) {
        out << "    {\n";
        out << "      \"index\": " << checkIndices[i] << ",\n";
        if (checkIndices[i] >= 0 && checkIndices[i] < (int)arr.size())
            out << "      \"value\": " << arr[checkIndices[i]] << ",\n";
        out << "      \"comparing\": true,\n";
        out << "      \"found\": " << (foundStates[i] ? "true" : "false") << ",\n";
        out << "      \"message\": \"" << messages[i] << "\"\n";
        out << "    }";
        if (i+1 < checkIndices.size()) out << ",";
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
    int target = 0;
    vector<int> arr = getUserInput(target);

    if (arr.empty()) {
        cout << "❌ No input provided. JSON not generated.\n";
        return 0;
    }

    vector<int> checkIndices;
    vector<bool> foundStates;
    vector<string> messages;
    
    int resultIndex = -1;
    for (int i = 0; i < (int)arr.size(); ++i) {
        checkIndices.push_back(i);
        if (arr[i] == target) {
            foundStates.push_back(true);
            messages.push_back("Target " + to_string(target) + " found at index " + to_string(i) + "!");
            resultIndex = i;
            break;
        } else {
            foundStates.push_back(false);
            messages.push_back("Checking index " + to_string(i) + ": " + to_string(arr[i]) + " != " + to_string(target));
        }
    }

    if (resultIndex == -1) {
        checkIndices.push_back(-1);
        foundStates.push_back(false);
        messages.push_back("Target " + to_string(target) + " not found in array");
    }

    string outpath = "../frontend/public/data/linearSearchData.json";
    write_json(arr, target, checkIndices, foundStates, messages, resultIndex, outpath);
    cout << "✅ JSON generated at: " << outpath << "\n";
    return 0;
}
