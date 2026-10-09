def getAverageSeriesData(seriesData_list):
    aggregated_data = {}
    for series in seriesData_list:
        for data_point in series:
            time = data_point['Time']
            value = data_point['value']
            if time in aggregated_data:
                aggregated_data[time]['sum'] += value
                aggregated_data[time]['count'] += 1
            else:
                aggregated_data[time] = {'sum': value, 'count': 1}
    average_data = []
    for time, values in aggregated_data.items():
        average_value = values['sum'] / values['count']
        average_data.append({"Time": time, "value": average_value})
    return sorted(average_data, key=lambda x: x['Time'])
