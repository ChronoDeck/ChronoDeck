### Status of the Code
We are working hard to release more feature-complete version of the system in the future.

### Basic Introduction

ChronoDeck is a visual analytics system we have developed for hierarchical time series analysis. It leverages the combination of dimension reduction and small multiples visualizations in a multi-column layout, alongside interactions including highlight, align, filter, and select, to support six analytical tasks: **summarize**, **compare**, **relate**, **compute**, **rearrange**, and **reshape**, on four categories of targeted entities: **node**, **layer**, **path**, and **tree**.


### Implementation

We implement ChronoDeck from two modules: frontend and backend. 

  #### Frontend

JavaScript, Vue.js, Vite, Vuex, and D3.

#### Backend Server

Python, Flask, numpy, and sklearn.

### Dataset of Hierarchical Time Series

In the repo, we include one dataset of hierarchical time series: the tourism dataset.

#### The Tourism Dataset

- This dataset consists of three levels: country, state, and region.
It is introduced in the book [1]. In our case, Holiday and visiting purposes are selected because they represent the majority of traveling activity. 
- We also pre-select the seasonal component of each time series through STL decomposition for quick start. Z-normalization is defaultly applied to the dataset.
- The selected time range is configured in default as the one mentioned in the case, you can randomly brush the time series chart for exploration.

### Setup
#### Create conda env
```bash
conda create -n env_name python=3.8.17
```

#### Install Python Packages
```bash
cd ChronoDeck/backend
pip install -r requirements.txt
```

#### Install Dependencies
We expect node version to be 20.12.2.

```bash
npm install
```

#### Run the Frontend

```bash
npm run dev
```

#### Run the Backend

```bash
python backend/server.py
```

### References

[1]: R. Hyndman and G. Athanasopoulos, Forecasting: Principles and Practice, 3rd ed. Melbourne, Australia: OTexts, 2021.



