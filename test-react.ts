import React from 'react';

class MyComp extends React.Component<{foo: string}> {
    render() {
        return this.props.foo;
    }
}
