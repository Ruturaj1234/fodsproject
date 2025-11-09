#include <iostream>
#include <fstream>
#include <vector>
#include <string>
#include <sstream>
using namespace std;

vector<int> parse_args_or_file(int argc, char* argv[]) {
    vector<int> arr;
    if (argc >= 2) {
        string s = argv[1];
        string token;
        stringstream ss(s);
        while (getline(ss, token, ',')) {
            try { arr.push_back(stoi(token)); } catch(...) {}
        }
    } else {
        ifstream in("input.txt");
        if (in.is_open()) {
            string line; if (getline(in, line)) {
                string token; stringstream ss(line);
                while (getline(ss, token, ',')) {
                    try { arr.push_back(stoi(token)); } catch(...) {}
                }
            }
            in.close();
        }
    }
    return arr;
}

void write_json(const vector<vector<int>>& states,
                const vector<pair<int,int>>& compares,
                const vector<pair<int,int>>& swaps,
                const string &outpath) {
    ofstream out(outpath);
    out << "[\n";
    size_t n = states.size();
    for (size_t i = 0; i < n; ++i) {
        out << "  { \"arr\": [";
        for (size_t j = 0; j < states[i].size(); ++j) {
            out << states[i][j];
            if (j+1 < states[i].size()) out << ", ";
        }
        out << "]";
        if (i < compares.size() && (compares[i].first!=-1 || compares[i].second!=-1))
            out << ", \"compare\": [" << compares[i].first << ", " << compares[i].second << "]";
        if (i < swaps.size() && (swaps[i].first!=-1 || swaps[i].second!=-1))
            out << ", \"swap\": [" << swaps[i].first << ", " << swaps[i].second << "]";
        out << " }";
        if (i+1 < n) out << ",";
        out << "\n";
    }
    out << "]\n";
    out.close();
}

int main(int argc, char* argv[]) {
    vector<int> arr = parse_args_or_file(argc, argv);
    if (arr.empty()) arr = {5,3,8,2,6};

    vector<vector<int>> states;
    vector<pair<int,int>> compares;
    vector<pair<int,int>> swaps;

    states.push_back(arr); compares.push_back({-1,-1}); swaps.push_back({-1,-1});

    int n = arr.size();
    for (int i = 1; i < n; ++i) {
        int key = arr[i];
        int j = i - 1;

        // mark comparison of (i, j)
        compares.push_back({i, j});
        swaps.push_back({-1, -1});
        states.push_back(arr);

        while (j >= 0 && arr[j] > key) {
            compares.push_back({j, j+1});
            swaps.push_back({j, j+1});
            arr[j+1] = arr[j];
            states.push_back(arr);
            j = j - 1;
        }
        arr[j+1] = key;
        states.push_back(arr);
        compares.push_back({-1,-1});
        swaps.push_back({-1,-1});
    }

string outpath = "../frontend/public/data/insertionsortsteps.json";
    write_json(states, compares, swaps, outpath);
    cout << "✅ generated " << outpath << "\n";
    return 0;
}
