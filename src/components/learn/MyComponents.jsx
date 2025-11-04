const MyComponent = () => {
    //const hoidanit = "eric";
    const hoidanit = [1, 2, 3]
    // const hoidanit = {
    //     name: "hoidanit",
    //     age: 20
    // }
    return (
        <>
            <div>{JSON.stringify(hoidanit)} & hoidanit update</div>
            <div>{console.log("Eric")}</div>
            <div className="child"
                style={
                    {
                        borderRadius: "10px",
                        border: "1px",
                        borderStyle: "solid"
                    }

                }>Child</div>
        </>

    );
}
export { MyComponent }